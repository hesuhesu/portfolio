package com.healingsam.angeljournal.owner.sse.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.healingsam.angeljournal.owner.sse.dto.req.OwnerSseTestMessageAllReq;
import com.healingsam.angeljournal.owner.sse.dto.req.OwnerSseTestMessageReq;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseConnectionRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseConnectionStatsRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseDetachRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseSchoolConnectionRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseServerStatusRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseTestMessageRes;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.medical.survey.sse.MedicalWaitingSseBroadcaster;
import com.healingsam.angeljournal.user.medical.survey.sse.SseSubscriptionSnapshot;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Owner 전용 진료 대기 SSE 모니터링·제어 서비스.
 * schoolOid·memberOid 는 메모리 구독 상태에서만 사용한다 (DB 조회 없음).
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class OwnerSseService {

    private final MedicalWaitingSseBroadcaster medicalWaitingSseBroadcaster;
    private final ObjectMapper objectMapper;

    @Value("${app.sse.heartbeat-interval-ms:30000}")
    private long heartbeatIntervalMs;

    /** 현재 SSE 연결 현황 */
    public List<OwnerSseConnectionRes> findConnections() {
        return medicalWaitingSseBroadcaster.listSubscriptionSnapshots().stream()
            .map(this::toConnectionRes)
            .toList();
    }

    /** SSE 연결 통계 (현재/최대) */
    public OwnerSseConnectionStatsRes findConnectionStats() {
        return OwnerSseConnectionStatsRes.builder()
            .currentConnections(medicalWaitingSseBroadcaster.getCurrentConnectionCount())
            .maxConnections(medicalWaitingSseBroadcaster.getPeakConnectionCount())
            .build();
    }

    /** 특정 기관 SSE 연결 현황 (메모리 구독만 필터) */
    public List<OwnerSseConnectionRes> findConnectionsBySchool(int schoolOid) {
        return medicalWaitingSseBroadcaster.listSubscriptionSnapshots().stream()
            .filter(snapshot -> snapshot.schoolOid() == schoolOid)
            .map(this::toConnectionRes)
            .toList();
    }

    /** 기관별 SSE 연결 수 (메모리 집계) */
    public List<OwnerSseSchoolConnectionRes> findSchoolConnectionCounts() {
        Map<Integer, Integer> counts = medicalWaitingSseBroadcaster.countConnectionsBySchool();
        if (counts.isEmpty()) {
            return List.of();
        }

        List<OwnerSseSchoolConnectionRes> result = new ArrayList<>(counts.size());
        counts.forEach((oid, connectionCount) -> result.add(
            OwnerSseSchoolConnectionRes.builder()
                .schoolOid(oid)
                .connectionCount(connectionCount)
                .build()));
        return result;
    }

    /** 전체 SSE 연결 강제 종료 */
    @Transactional
    public OwnerSseDetachRes detachAll() {
        int detached = medicalWaitingSseBroadcaster.detachAll();
        log.info("Owner SSE 전체 강제 종료 완료 detached={}", detached);
        return OwnerSseDetachRes.builder().detachedCount(detached).build();
    }

    /** 특정 기관 SSE 연결 강제 종료 */
    @Transactional
    public OwnerSseDetachRes detachBySchool(int schoolOid) {
        int detached = medicalWaitingSseBroadcaster.detachBySchool(schoolOid);
        log.info("Owner SSE 기관 강제 종료 완료 schoolOid={}, detached={}", schoolOid, detached);
        return OwnerSseDetachRes.builder().detachedCount(detached).build();
    }

    /** SSE 테스트 메시지 발송 (특정 학교) */
    @Transactional
    public OwnerSseTestMessageRes sendTestMessage(OwnerSseTestMessageReq request) {
        ensureSseEnabled();

        String eventName = resolveEventName(request.getEventName());
        String payload = buildTestPayload(request.getMessage());
        int sentCount = medicalWaitingSseBroadcaster.sendCustomEvent(
            request.getSchoolOid(), eventName, payload);

        log.info("Owner SSE 테스트 메시지 발송 schoolOid={}, event={}, sentCount={}",
            request.getSchoolOid(), eventName, sentCount);

        return OwnerSseTestMessageRes.builder()
            .schoolOid(request.getSchoolOid())
            .sentCount(sentCount)
            .build();
    }

    /** SSE 테스트 메시지 전체 발송 */
    @Transactional
    public OwnerSseTestMessageRes sendTestMessageToAll(OwnerSseTestMessageAllReq request) {
        ensureSseEnabled();

        String eventName = resolveEventName(request.getEventName());
        String payload = buildTestPayload(request.getMessage());
        int sentCount = medicalWaitingSseBroadcaster.sendCustomEventToAll(eventName, payload);

        log.info("Owner SSE 테스트 메시지 전체 발송 event={}, sentCount={}", eventName, sentCount);

        return OwnerSseTestMessageRes.builder()
            .sentCount(sentCount)
            .build();
    }

    /** SSE 서버 상태 (Heartbeat, Timeout, 연결 수) */
    public OwnerSseServerStatusRes findServerStatus() {
        Map<Integer, Integer> bySchool = medicalWaitingSseBroadcaster.countConnectionsBySchool();
        return OwnerSseServerStatusRes.builder()
            .enabled(medicalWaitingSseBroadcaster.isEnabled())
            .emitterTimeoutMs(medicalWaitingSseBroadcaster.getEmitterTimeoutMs())
            .heartbeatIntervalMs(heartbeatIntervalMs)
            .currentConnections(medicalWaitingSseBroadcaster.getCurrentConnectionCount())
            .maxConnections(medicalWaitingSseBroadcaster.getPeakConnectionCount())
            .connectedSchoolCount(bySchool.size())
            .build();
    }

    /** 구독 스냅샷 → 응답 DTO (DB 조회 없이 메모리 값만 매핑) */
    private OwnerSseConnectionRes toConnectionRes(SseSubscriptionSnapshot snapshot) {
        return OwnerSseConnectionRes.builder()
            .subscriptionId(snapshot.subscriptionId())
            .schoolOid(snapshot.schoolOid())
            .memberOid(snapshot.memberOid())
            .build();
    }

    private void ensureSseEnabled() {
        if (!medicalWaitingSseBroadcaster.isEnabled()) {
            throw new CommonException("진료 대기 알림 기능이 현재 비활성화되어 있습니다.", HttpStatus.BAD_REQUEST);
        }
    }

    private String resolveEventName(String eventName) {
        if (eventName == null || eventName.isBlank()) {
            return "test";
        }
        return eventName;
    }

    private String buildTestPayload(String message) {
        Map<String, String> body = Map.of("action", "test", "message", message);
        try {
            return objectMapper.writeValueAsString(body);
        } catch (JsonProcessingException e) {
            log.error("SSE 테스트 payload 직렬화 실패", e);
            throw new CommonException("테스트 메시지를 처리할 수 없습니다.", HttpStatus.BAD_REQUEST);
        }
    }
}
