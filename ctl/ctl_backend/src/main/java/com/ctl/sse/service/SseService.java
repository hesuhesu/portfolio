package com.ctl.sse.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.io.IOException;
import java.util.Iterator;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Service
@Slf4j
public class SseService {
    private final Map<Long, Set<SseEmitter>> emitters = new ConcurrentHashMap<>();

    private static final long TIMEOUT = 30L * 60 * 1000; // 30분

    public SseEmitter connect(Long memberId) {
        // userId + identifyKey 검증
        // (이미 Spring Security에서 인증이 끝났다면 생략 가능)

        SseEmitter emitter = new SseEmitter(TIMEOUT);

        emitters.computeIfAbsent(memberId, key -> ConcurrentHashMap.newKeySet())
                .add(emitter);

        emitter.onCompletion(() -> removeEmitter(memberId, emitter));
        emitter.onTimeout(() -> removeEmitter(memberId, emitter));
        emitter.onError(e -> removeEmitter(memberId, emitter));

        try {

            // 최초 연결 성공 이벤트
            emitter.send(
                    SseEmitter.event()
                            .name("connect")
                            .data("connected")
            );

        } catch (IOException e) {
            log.error("sse 연결 실패 - userId : {}, message : {}", memberId, e.getMessage());
            removeEmitter(memberId, emitter);
        }

        log.info("sse 연결 성공 - userId : {}", memberId);

        return emitter;
    }

    /**
     * 특정 회원에게 알림 전송
     */
    public void send(Long receiverUserId, Object data) {

        Set<SseEmitter> userEmitters = emitters.get(receiverUserId);

        if (userEmitters == null || userEmitters.isEmpty()) {
            return;
        }

        Iterator<SseEmitter> iterator = userEmitters.iterator();

        while (iterator.hasNext()) {

            SseEmitter emitter = iterator.next();

            try {

                emitter.send(
                        SseEmitter.event()
                                .name("notification")
                                .data(data)
                );

            } catch (IOException e) {
                log.error("sse 전송 실패 - userId : {}, message : {}", receiverUserId, e.getMessage());
                iterator.remove();
            }

        }

        if (userEmitters.isEmpty()) {
            emitters.remove(receiverUserId);
        }

        log.info("sse 전송 성공 - userId : {}", receiverUserId);
    }

    /**
     * emitter 제거
     */
    private void removeEmitter(Long userId, SseEmitter emitter) {

        Set<SseEmitter> userEmitters = emitters.get(userId);

        if (userEmitters == null) {
            return;
        }

        userEmitters.remove(emitter);

        if (userEmitters.isEmpty()) {
            emitters.remove(userId);
        }
    }
}
