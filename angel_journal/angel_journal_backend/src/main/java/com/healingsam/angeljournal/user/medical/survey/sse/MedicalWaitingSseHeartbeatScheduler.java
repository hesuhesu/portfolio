package com.healingsam.angeljournal.user.medical.survey.sse;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * {@link MedicalWaitingSseBroadcaster} 가 켜져 있을 때만 하트비트 스케줄을 등록한다.
 */
@Component
@RequiredArgsConstructor
@ConditionalOnProperty(prefix = "app.sse.medical-waiting", name = "enabled", havingValue = "true")
public class MedicalWaitingSseHeartbeatScheduler {

    private final MedicalWaitingSseBroadcaster medicalWaitingSseBroadcaster;

    @Scheduled(fixedDelayString = "${app.sse.heartbeat-interval-ms:25000}")
    public void sendHeartbeat() {
        medicalWaitingSseBroadcaster.sendHeartbeat();
    }
}
