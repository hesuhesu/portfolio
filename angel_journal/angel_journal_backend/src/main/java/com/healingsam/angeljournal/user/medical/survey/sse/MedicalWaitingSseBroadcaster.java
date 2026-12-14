package com.healingsam.angeljournal.user.medical.survey.sse;

import java.io.IOException;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;
import jakarta.annotation.PreDestroy;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

/**
 * 진료 대기자 목록 갱신 알림(SSE). 단일 서버 인스턴스 기준 메모리 보관.
 * 클라이언트는 이벤트 수신 후 기존 GET /waiting 으로 재조회(A안).
 * <p>
 * {@code app.sse.medical-waiting.enabled=false} 이면 구독·브로드캐스트·백그라운드 스케줄을 사용하지 않는다.
 */
@Component
@Slf4j
public class MedicalWaitingSseBroadcaster {

    private final boolean enabled;

    /** 학교 OID 별 구독자 목록 */
    private final ConcurrentHashMap<Integer, CopyOnWriteArrayList<SseEmitter>> emittersBySchool =
        new ConcurrentHashMap<>();
    /** subscriptionId → 구독 정보 (명시 detach API 용) */
    private final ConcurrentHashMap<String, SseSubscription> subscriptionsById =
        new ConcurrentHashMap<>();
    private final ConcurrentHashMap<Integer, Boolean> pendingBroadcastBySchool =
        new ConcurrentHashMap<>();

    /** SseEmitter 수명(ms). 만료 시 클라이언트가 재연결한다. */
    private final long emitterTimeoutMs;
    /** 서버 기동 이후 최대 동시 연결 수 (Owner 모니터링용) */
    private final AtomicInteger peakConnections = new AtomicInteger(0);
    private static final long BROADCAST_DEBOUNCE_MS = 350L;
    private final ScheduledExecutorService broadcastScheduler;

    public MedicalWaitingSseBroadcaster(
        @Value("${app.sse.medical-waiting.enabled:false}") boolean enabled,
        @Value("${app.sse.emitter-timeout-ms:32400000}") long emitterTimeoutMs) {
        this.enabled = enabled;
        this.emitterTimeoutMs = emitterTimeoutMs;
        this.broadcastScheduler = enabled
            ? Executors.newSingleThreadScheduledExecutor(r -> {
                Thread thread = new Thread(r, "medical-waiting-sse-broadcast");
                thread.setDaemon(true);
                return thread;
            })
            : null;
        if (!enabled) {
            log.info("MedicalWaitingSseBroadcaster 비활성화(app.sse.medical-waiting.enabled=false)");
        }
    }

    /**
     * 클라이언트 구독 시작. 연결 직후 connected 이벤트 1회 전송(subscriptionId 포함).
     * 공용 계정 동시 접속을 허용한다 — 구독 단위 unique 는 subscriptionId 이다.
     * 좀비 정리는 클라이언트 detach API·emitter 타임아웃·heartbeat 로 처리한다.
     */
    public SseEmitter subscribe(int schoolOid, int memberOid) {
        if (!enabled) {
            throw new UnsupportedOperationException(
                "진료 대기 SSE가 비활성화되어 있습니다. app.sse.medical-waiting.enabled=true 로 켤 수 있습니다.");
        }

        String subscriptionId = UUID.randomUUID().toString();
        SseEmitter emitter = new SseEmitter(emitterTimeoutMs);
        SseSubscription subscription = new SseSubscription(subscriptionId, schoolOid, memberOid, emitter);
        subscriptionsById.put(subscriptionId, subscription);
        emittersBySchool.computeIfAbsent(schoolOid, k -> new CopyOnWriteArrayList<>()).add(emitter);
        refreshPeakConnections();
        log.info("SSE 구독 추가 subscriptionId={}, memberOid={}, schoolOid={}, schoolConnections={}, totalConnections={}",
            subscriptionId, memberOid, schoolOid, schoolConnections(schoolOid), totalConnections());

        Runnable cleanup = () -> removeSubscription(subscriptionId, false);
        emitter.onCompletion(cleanup);
        emitter.onTimeout(cleanup);
        emitter.onError(e -> cleanup.run());

        try {
            String connectedPayload = String.format(
                "{\"action\":\"refetch\",\"subscriptionId\":\"%s\"}", subscriptionId);
            emitter.send(
                SseEmitter.event()
                    .name("connected")
                    .data(connectedPayload, MediaType.APPLICATION_JSON));
        } catch (IOException e) {
            log.warn("SSE connected 이벤트 전송 실패 subscriptionId={}, schoolOid={}",
                subscriptionId, schoolOid, e);
            removeSubscription(subscriptionId, false);
        }
        return emitter;
    }

    /**
     * 클라이언트가 구독 해제 API를 호출했을 때 서버 메모리에서 즉시 연결을 제거한다.
     * 프록시가 TCP 종료를 늦게 전달해 onCompletion 이 지연되는 경우를 보완한다.
     *
     * @return 이미 해제됐거나 없으면 false
     */
    public boolean detach(String subscriptionId) {
        return removeSubscription(subscriptionId, true);
    }

    /**
     * 구독 제거 공통 처리.
     *
     * @param completeEmitter true 이면 emitter.complete() 호출 (detach API)
     */
    private boolean removeSubscription(String subscriptionId, boolean completeEmitter) {
        SseSubscription subscription = subscriptionsById.remove(subscriptionId);
        if (subscription == null) {
            return false;
        }

        int schoolOid = subscription.schoolOid();
        SseEmitter emitter = subscription.emitter();
        CopyOnWriteArrayList<SseEmitter> list = emittersBySchool.get(schoolOid);
        if (list != null) {
            list.remove(emitter);
            if (list.isEmpty()) {
                emittersBySchool.remove(schoolOid, list);
            }
        }

        if (completeEmitter) {
            try {
                emitter.complete();
            } catch (Exception e) {
                log.debug("SSE emitter complete 실패 subscriptionId={}", subscriptionId, e);
            }
        }

        log.info("SSE 구독 제거 subscriptionId={}, schoolOid={}, schoolConnections={}, totalConnections={}",
            subscriptionId, schoolOid, schoolConnections(schoolOid), totalConnections());
        return true;
    }

    // --- Owner SSE 관리 API용 ---

    /** 진료 대기 SSE 활성 여부 */
    public boolean isEnabled() {
        return enabled;
    }

    /** SseEmitter 타임아웃(ms) */
    public long getEmitterTimeoutMs() {
        return emitterTimeoutMs;
    }

    /** 현재 활성 구독 수 */
    public int getCurrentConnectionCount() {
        return totalConnections();
    }

    /** 서버 기동 이후 최대 동시 구독 수 */
    public int getPeakConnectionCount() {
        return peakConnections.get();
    }

    /** 현재 구독 목록 스냅샷 (복사본) */
    public List<SseSubscriptionSnapshot> listSubscriptionSnapshots() {
        return subscriptionsById.values().stream()
            .map(sub -> new SseSubscriptionSnapshot(
                sub.subscriptionId(), sub.schoolOid(), sub.memberOid()))
            .toList();
    }

    /** 학교(기관)별 활성 구독 수 */
    public Map<Integer, Integer> countConnectionsBySchool() {
        Map<Integer, Integer> counts = new LinkedHashMap<>();
        emittersBySchool.forEach((schoolOid, emitters) -> {
            if (!emitters.isEmpty()) {
                counts.put(schoolOid, emitters.size());
            }
        });
        return counts;
    }

    /** 전체 구독 강제 종료 */
    public int detachAll() {
        List<String> subscriptionIds = new ArrayList<>(subscriptionsById.keySet());
        int detached = 0;
        for (String subscriptionId : subscriptionIds) {
            if (removeSubscription(subscriptionId, true)) {
                detached++;
            }
        }
        log.warn("Owner SSE 전체 강제 종료 detached={}", detached);
        return detached;
    }

    /** 특정 학교(기관) 구독 전부 강제 종료 */
    public int detachBySchool(int schoolOid) {
        List<String> subscriptionIds = subscriptionsById.entrySet().stream()
            .filter(entry -> entry.getValue().schoolOid() == schoolOid)
            .map(Map.Entry::getKey)
            .toList();
        int detached = 0;
        for (String subscriptionId : subscriptionIds) {
            if (removeSubscription(subscriptionId, true)) {
                detached++;
            }
        }
        log.warn("Owner SSE 기관 강제 종료 schoolOid={}, detached={}", schoolOid, detached);
        return detached;
    }

    /**
     * Owner 테스트용 커스텀 이벤트 전송.
     *
     * @return 실제 전송 성공 건수
     */
    public int sendCustomEvent(int schoolOid, String eventName, String jsonPayload) {
        if (!enabled) {
            return 0;
        }
        List<SseEmitter> list = emittersBySchool.get(schoolOid);
        if (list == null || list.isEmpty()) {
            return 0;
        }
        int sent = 0;
        for (SseEmitter emitter : list) {
            try {
                emitter.send(SseEmitter.event().name(eventName).data(jsonPayload, MediaType.APPLICATION_JSON));
                sent++;
            } catch (Exception e) {
                log.debug("Owner SSE 테스트 전송 실패 schoolOid={}, event={}", schoolOid, eventName, e);
                detachByEmitter(schoolOid, emitter);
            }
        }
        return sent;
    }

    /**
     * Owner 테스트용 커스텀 이벤트 전체 브로드캐스트.
     *
     * @return 실제 전송 성공 건수
     */
    public int sendCustomEventToAll(String eventName, String jsonPayload) {
        if (!enabled) {
            return 0;
        }
        int sent = 0;
        for (Integer schoolOid : List.copyOf(emittersBySchool.keySet())) {
            sent += sendCustomEvent(schoolOid, eventName, jsonPayload);
        }
        return sent;
    }

    private void refreshPeakConnections() {
        int current = totalConnections();
        peakConnections.updateAndGet(peak -> Math.max(peak, current));
    }

    private void detachByEmitter(int schoolOid, SseEmitter emitter) {
        subscriptionsById.entrySet().stream()
            .filter(entry -> entry.getValue().emitter() == emitter)
            .map(entry -> entry.getKey())
            .findFirst()
            .ifPresent(subscriptionId -> removeSubscription(subscriptionId, false));
    }

    /** 구독 1건 (subscriptionId 기준으로 detach 연동) */
    private record SseSubscription(
        String subscriptionId,
        int schoolOid,
        int memberOid,
        SseEmitter emitter
    ) {
    }

    /**
     * 해당 학교에 연결된 클라이언트에게 알림을 보낸다.
     *
     * @param eventName waiting-added | waiting-updated | waiting-removed
     */
    public void broadcast(int schoolOid, String eventName) {
        if (!enabled || broadcastScheduler == null) {
            return;
        }
        if (schoolConnections(schoolOid) == 0) {
            return;
        }
        // 급격한 변경 이벤트 폭주 시, 짧은 윈도우로 합쳐서 refetch 폭주를 완화한다.
        if (pendingBroadcastBySchool.putIfAbsent(schoolOid, Boolean.TRUE) != null) {
            return;
        }
        broadcastScheduler.schedule(() -> {
            try {
                broadcastNow(schoolOid, eventName);
            } finally {
                pendingBroadcastBySchool.remove(schoolOid);
            }
        }, BROADCAST_DEBOUNCE_MS, TimeUnit.MILLISECONDS);
    }

    /** {@link MedicalWaitingSseHeartbeatScheduler} 에서만 호출 (enabled=true 일 때만 빈 존재). */
    public void sendHeartbeat() {
        if (!enabled) {
            return;
        }
        for (Integer schoolOid : emittersBySchool.keySet()) {
            broadcastEvent(schoolOid, "ping", "{\"action\":\"keepalive\"}", false);
        }
    }

    private void broadcastNow(int schoolOid, String eventName) {
        boolean success = broadcastEvent(schoolOid, eventName, "{\"action\":\"refetch\"}", true);
        if (success) {
            log.debug("SSE 알림 전송 schoolOid={}, event={}, schoolConnections={}",
                schoolOid, eventName, schoolConnections(schoolOid));
        }
    }

    private boolean broadcastEvent(int schoolOid, String eventName, String payload, boolean verboseFailureLog) {
        List<SseEmitter> list = emittersBySchool.get(schoolOid);
        if (list == null || list.isEmpty()) {
            return false;
        }
        boolean sent = false;
        for (SseEmitter emitter : list) {
            try {
                emitter.send(SseEmitter.event().name(eventName).data(payload, MediaType.APPLICATION_JSON));
                sent = true;
            } catch (Exception e) {
                if (verboseFailureLog) {
                    log.debug("SSE 개별 전송 실패 후 제거 schoolOid={}, event={}", schoolOid, eventName, e);
                }
                detachByEmitter(schoolOid, emitter);
            }
        }
        return sent;
    }

    private int schoolConnections(int schoolOid) {
        List<SseEmitter> list = emittersBySchool.get(schoolOid);
        return list == null ? 0 : list.size();
    }

    private int totalConnections() {
        return emittersBySchool.values().stream().mapToInt(List::size).sum();
    }

    @PreDestroy
    void shutdown() {
        if (broadcastScheduler != null) {
            broadcastScheduler.shutdown();
        }
    }
}
