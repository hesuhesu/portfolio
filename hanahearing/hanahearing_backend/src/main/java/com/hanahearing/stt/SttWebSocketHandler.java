package com.hanahearing.stt;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.grpc.StatusRuntimeException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.socket.BinaryMessage;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.AbstractWebSocketHandler;

import java.io.IOException;
import java.util.Base64;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
@RequiredArgsConstructor
@Slf4j
public class SttWebSocketHandler extends AbstractWebSocketHandler {
    /** Google streaming recognize 세션 상한(약 5분) — 만료 전 선제 재시작 */
    private static final long MAX_STREAM_MILLIS = 4 * 60 * 1000;
    private static final int STREAM_RESTART_MAX_ATTEMPTS = 3;

    private final GoogleStreamingSttService googleStreamingSttService;
    private final ObjectMapper objectMapper = new ObjectMapper();
    private final Map<String, StreamingSession> sessions = new ConcurrentHashMap<>();
    private final Map<String, Long> audioChunkCounters = new ConcurrentHashMap<>();

    @Override
    public void afterConnectionEstablished(WebSocketSession session) {
        log.info("connected. sessionId={}", session.getId());
    }

    @Override
    protected void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
        ClientMessage clientMessage = objectMapper.readValue(message.getPayload(), ClientMessage.class);

        if ("start".equals(clientMessage.getType())) {
            String languageCode = clientMessage.getLanguageCode() != null
                    ? clientMessage.getLanguageCode()
                    : "ko-KR";
            try {
                StreamingSession streamingSession = googleStreamingSttService.start(session, languageCode);
                sessions.put(session.getId(), streamingSession);
                send(session, ServerMessage.started());
            } catch (Exception e) {
                log.error("STT start failed. sessionId={}", session.getId(), e);
                send(session, ServerMessage.error(
                        "STT 시작 실패: " + (e.getMessage() == null ? "알 수 없는 오류" : e.getMessage())));
            }
            return;
        }

        if ("stop".equals(clientMessage.getType())) {
            StreamingSession streamingSession = sessions.remove(session.getId());
            audioChunkCounters.remove(session.getId());
            if (streamingSession != null) {
                googleStreamingSttService.stop(streamingSession);
            }
            send(session, ServerMessage.closed());
            return;
        }

        if ("audio".equals(clientMessage.getType())) {
            if (!StringUtils.hasText(clientMessage.getData())) {
                return;
            }
            byte[] audioBytes = Base64.getDecoder().decode(clientMessage.getData().trim());
            processAudioBytes(session, audioBytes);
            return;
        }

        send(session, ServerMessage.error("지원하지 않는 메시지 타입입니다: " + clientMessage.getType()));
    }

    @Override
    protected void handleBinaryMessage(WebSocketSession session, BinaryMessage message) {
        byte[] audioBytes = new byte[message.getPayloadLength()];
        message.getPayload().get(audioBytes);
        processAudioBytes(session, audioBytes);
    }

    private void processAudioBytes(WebSocketSession session, byte[] audioBytes) {
        if (audioBytes == null || audioBytes.length == 0) {
            return;
        }

        StreamingSession streamingSession = sessions.get(session.getId());
        if (streamingSession == null) {
            try {
                send(session, ServerMessage.error("먼저 start 메시지를 보내야 합니다."));
            } catch (Exception e) {
                log.error("error message send failed. sessionId={}", session.getId(), e);
            }
            return;
        }

        long chunkNo = audioChunkCounters.merge(session.getId(), 1L, Long::sum);
        if (chunkNo == 1 || chunkNo % 100 == 0) {
            log.debug("STT audio chunk. sessionId={}, chunkNo={}, bytes={}", session.getId(), chunkNo, audioBytes.length);
        }

        try {
            if (isExpired(streamingSession)) {
                streamingSession = restartSessionWithRetry(session, streamingSession);
            }
            googleStreamingSttService.sendAudio(streamingSession, audioBytes);
        } catch (StatusRuntimeException e) {
            log.warn("sendAudio failed. sessionId={}, restarting stream", session.getId(), e);
            try {
                streamingSession = restartSessionWithRetry(session, streamingSession);
                googleStreamingSttService.sendAudio(streamingSession, audioBytes);
            } catch (Exception ex) {
                log.error("restart failed after retries. sessionId={}", session.getId(), ex);
                try {
                    send(session, ServerMessage.error("STT 스트림 재시작 실패"));
                } catch (Exception ignored) {
                }
            }
        } catch (Exception e) {
            log.error("audio message handling failed. sessionId={}", session.getId(), e);
            try {
                send(session, ServerMessage.error("오디오 처리 중 오류가 발생했습니다."));
            } catch (Exception sendEx) {
                log.error("error message send failed. sessionId={}", session.getId(), sendEx);
            }
        }
    }

    private boolean isExpired(StreamingSession session) {
        return System.currentTimeMillis() - session.getStartedAt() >= MAX_STREAM_MILLIS;
    }

    private StreamingSession restartSession(WebSocketSession webSocketSession, StreamingSession oldSession)
            throws IOException {
        log.info("restartSession. sessionId={}", webSocketSession.getId());
        googleStreamingSttService.stop(oldSession);
        StreamingSession newSession = googleStreamingSttService.start(webSocketSession, oldSession.getLanguageCode());
        newSession.getFinalTranscript().append(oldSession.getFinalTranscript());
        newSession.setCurrentInterim(oldSession.getCurrentInterim());
        sessions.put(webSocketSession.getId(), newSession);
        return newSession;
    }

    private StreamingSession restartSessionWithRetry(
            WebSocketSession webSocketSession,
            StreamingSession oldSession) throws IOException {
        IOException lastIo = null;
        RuntimeException lastRuntime = null;
        for (int attempt = 1; attempt <= STREAM_RESTART_MAX_ATTEMPTS; attempt++) {
            try {
                return restartSession(webSocketSession, oldSession);
            } catch (IOException e) {
                lastIo = e;
                log.warn("restartSession attempt {}/{} failed. sessionId={}",
                        attempt, STREAM_RESTART_MAX_ATTEMPTS, webSocketSession.getId(), e);
            } catch (RuntimeException e) {
                lastRuntime = e;
                log.warn("restartSession attempt {}/{} failed. sessionId={}",
                        attempt, STREAM_RESTART_MAX_ATTEMPTS, webSocketSession.getId(), e);
            }
        }
        if (lastIo != null) {
            throw lastIo;
        }
        if (lastRuntime != null) {
            throw lastRuntime;
        }
        throw new IOException("STT stream restart failed");
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
        StreamingSession streamingSession = sessions.remove(session.getId());
        audioChunkCounters.remove(session.getId());
        if (streamingSession != null) {
            googleStreamingSttService.stop(streamingSession);
        }
        log.info("closed. sessionId={}, code={}, reason={}", session.getId(), status.getCode(), status.getReason());
    }

    private void send(WebSocketSession session, ServerMessage message) throws Exception {
        if (!session.isOpen()) {
            return;
        }
        synchronized (session) {
            session.sendMessage(new TextMessage(objectMapper.writeValueAsString(message)));
        }
    }
}
