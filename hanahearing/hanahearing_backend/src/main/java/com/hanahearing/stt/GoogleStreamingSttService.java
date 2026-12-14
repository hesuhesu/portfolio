package com.hanahearing.stt;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.api.gax.rpc.BidiStream;
import com.google.cloud.speech.v2.*;
import com.google.protobuf.ByteString;
import io.grpc.StatusRuntimeException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

import java.io.IOException;
import java.util.Locale;
import java.util.Set;

@Service
@Slf4j
public class GoogleStreamingSttService {

    private static final Set<String> CHIRP_MODEL_PREFIXES = Set.of("chirp");
    /** 현장 스트리밍은 telephony + 기본 recognizer(_) 조합이 안정적 */
    private static final String GLOBAL_STREAMING_MODEL_DEFAULT = "telephony";

    @Value("${google.cloud.project-id}")
    private String projectId;

    @Value("${google.cloud.location}")
    private String location;

    @Value("${google.cloud.recognizer-id:}")
    private String recognizerId;

    @Value("${google.cloud.streaming-stt-model:telephony}")
    private String streamingSttModel;

    @Value("${google.cloud.streaming-stt-location:}")
    private String streamingSttLocation;

    @Value("${google.cloud.streaming-stt-recognizer-id:}")
    private String streamingSttRecognizerId;

    @Value("${google.cloud.streaming-stt-enable-punctuation:true}")
    private boolean streamingSttEnablePunctuation;

    private final ObjectMapper objectMapper;
    private final GoogleStreamingSttClientProvider speechClientProvider;
    private String recognizer;

    public GoogleStreamingSttService(
            ObjectMapper objectMapper,
            GoogleStreamingSttClientProvider speechClientProvider
    ) {
        this.objectMapper = objectMapper;
        this.speechClientProvider = speechClientProvider;
    }

    public StreamingSession start(WebSocketSession webSocketSession, String languageCode) throws IOException {
        String sttLocation = resolveStreamingLocation();
        String effectiveRecognizerId = resolveStreamingRecognizerId();
        String effectiveModel = resolveEffectiveStreamingModel(sttLocation);

        RecognitionConfig.Builder recognitionConfigBuilder = RecognitionConfig.newBuilder()
                .setExplicitDecodingConfig(
                        ExplicitDecodingConfig.newBuilder()
                                .setEncoding(ExplicitDecodingConfig.AudioEncoding.LINEAR16)
                                .setSampleRateHertz(16000)
                                .setAudioChannelCount(1)
                                .build()
                )
                .addLanguageCodes(languageCode)
                .setModel(effectiveModel);

        if (streamingSttEnablePunctuation) {
            recognitionConfigBuilder.setFeatures(
                    RecognitionFeatures.newBuilder()
                            .setEnableAutomaticPunctuation(true)
                            .build()
            );
        }

        StreamingRecognitionConfig streamingConfig = StreamingRecognitionConfig.newBuilder()
                .setConfig(recognitionConfigBuilder.build())
                .setStreamingFeatures(
                        StreamingRecognitionFeatures.newBuilder()
                                .setInterimResults(true)
                                .build()
                )
                .build();

        recognizer = buildRecognizerResource(sttLocation, effectiveRecognizerId);

        log.info(
                "STT start. sessionId={}, recognizer={}, languageCode={}, model={}, location={}",
                webSocketSession.getId(),
                recognizer,
                languageCode,
                effectiveModel,
                sttLocation);

        SpeechClient client = speechClientProvider.getClient();
        BidiStream<StreamingRecognizeRequest, StreamingRecognizeResponse> bidiStream =
                client.streamingRecognizeCallable().call();

        bidiStream.send(
                StreamingRecognizeRequest.newBuilder()
                        .setRecognizer(recognizer)
                        .setStreamingConfig(streamingConfig)
                        .build()
        );

        StreamingSession streamingSession = new StreamingSession(client, bidiStream, languageCode);

        Thread responseThread = new Thread(() -> readResponses(webSocketSession, streamingSession), "stt-response-" + webSocketSession.getId());
        responseThread.setDaemon(true);
        responseThread.start();

        return streamingSession;
    }

    private void readResponses(WebSocketSession webSocketSession, StreamingSession streamingSession) {
        try {
            for (StreamingRecognizeResponse response : streamingSession.getBidiStream()) {
                for (var result : response.getResultsList()) {
                    if (result.getAlternativesCount() == 0) {
                        continue;
                    }
                    String transcript = result.getAlternatives(0).getTranscript();
                    if (transcript == null || transcript.isBlank()) {
                        continue;
                    }
                    if (result.getIsFinal()) {
                        streamingSession.getFinalTranscript().append(transcript).append(" ");
                        streamingSession.setCurrentInterim("");
                        // 장시간 상담에서도 WS 64KB 상한에 걸리지 않도록 증분 segment만 내려준다.
                        log.info("STT final. sessionId={}, chars={}", webSocketSession.getId(), transcript.length());
                        send(webSocketSession, ServerMessage.fin(transcript, null));
                    } else {
                        streamingSession.setCurrentInterim(transcript);
                        // 누적 displayText 재전송은 프론트가 로컬 finalText로 조합한다.
                        log.debug("STT interim. sessionId={}, chars={}", webSocketSession.getId(), transcript.length());
                        send(webSocketSession, ServerMessage.interim(transcript, null));
                    }
                }
            }
        } catch (StatusRuntimeException e) {
            log.warn("STT stream closed. sessionId={}, status={}", webSocketSession.getId(), e.getStatus(), e);
            notifyStreamError(webSocketSession, e);
        } catch (Exception e) {
            log.error("STT response thread error. sessionId={}", webSocketSession.getId(), e);
            notifyStreamError(webSocketSession, e);
        }
    }

    private void notifyStreamError(WebSocketSession webSocketSession, Exception e) {
        try {
            String message = mapStreamErrorMessage(e);
            send(webSocketSession, ServerMessage.error(message));
        } catch (Exception ignored) {
        }
    }

    /** gRPC 타임아웃 등 — 클라이언트에 raw 예외 대신 짧은 안내 */
    private String mapStreamErrorMessage(Exception e) {
        String raw = e.getMessage();
        if (raw == null || raw.isBlank()) {
            return "STT 스트림 오류";
        }
        if (raw.contains("Stream timed out") || raw.contains("no more client requests")) {
            return "STT_STREAM_TIMEOUT";
        }
        if (e instanceof StatusRuntimeException sre && sre.getStatus() != null) {
            String code = sre.getStatus().getCode().name();
            if ("ABORTED".equals(code) || "DEADLINE_EXCEEDED".equals(code)) {
                return "STT_STREAM_TIMEOUT";
            }
        }
        return raw;
    }

    public void sendAudio(StreamingSession session, byte[] audioBytes) {
        if (session == null || audioBytes == null || audioBytes.length == 0) {
            return;
        }
        StreamingRecognizeRequest audioRequest = StreamingRecognizeRequest.newBuilder()
                .setAudio(ByteString.copyFrom(audioBytes))
                .build();
        session.getBidiStream().send(audioRequest);
    }

    public void stop(StreamingSession session) {
        if (session == null) {
            return;
        }
        try {
            session.getBidiStream().closeSend();
        } catch (Exception e) {
            log.warn("closeSend error", e);
        }
    }

    private void send(WebSocketSession session, ServerMessage message) throws IOException {
        if (!session.isOpen()) {
            return;
        }
        synchronized (session) {
            session.sendMessage(new TextMessage(objectMapper.writeValueAsString(message)));
        }
    }

    private String resolveStreamingLocation() {
        if (StringUtils.hasText(streamingSttLocation)) {
            return streamingSttLocation.trim();
        }
        return location == null ? "global" : location.trim();
    }

    /** 스트리밍은 파일 STT용 hanahearingrecognizer 와 분리. 미설정 시 GCP 기본(_) */
    private String resolveStreamingRecognizerId() {
        if (StringUtils.hasText(streamingSttRecognizerId)) {
            return streamingSttRecognizerId.trim();
        }
        return "_";
    }

    private String buildRecognizerResource(String sttLocation, String effectiveRecognizerId) {
        String id = (effectiveRecognizerId == null || effectiveRecognizerId.isBlank()
                || "_".equals(effectiveRecognizerId.trim()))
                ? "_"
                : effectiveRecognizerId.trim();
        return "projects/" + projectId + "/locations/" + sttLocation + "/recognizers/" + id;
    }

    private String resolveEffectiveStreamingModel(String sttLocation) {
        String configured = (streamingSttModel == null || streamingSttModel.isBlank())
                ? GLOBAL_STREAMING_MODEL_DEFAULT
                : streamingSttModel.trim();
        if (sttLocation == null || sttLocation.isBlank() || "global".equalsIgnoreCase(sttLocation.trim())) {
            String normalized = configured.toLowerCase(Locale.ROOT);
            if (CHIRP_MODEL_PREFIXES.stream().anyMatch(normalized::startsWith)) {
                log.warn("[streaming-stt] model={} unavailable in global. Using {}.", configured, GLOBAL_STREAMING_MODEL_DEFAULT);
                return GLOBAL_STREAMING_MODEL_DEFAULT;
            }
        }
        return configured;
    }
}
