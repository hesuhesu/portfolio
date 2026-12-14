package com.hanahearing_mobile.ema.scheduler;

import com.hanahearing_mobile.ema.service.EmaService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/** EMA 청취기록 스케줄러 — 매일 자정 발송 시간 생성 + FCM 알림 예약 */
@Slf4j
@Component
@RequiredArgsConstructor
public class EmaScheduler {

    private final EmaService emaService;
    private final EmaNotificationScheduler emaNotificationScheduler;

    @Scheduled(cron = "0 0 0 * * *")
    public void generateDailyScheduledSendTimes() {
        log.info("EMA 일일 발송 시간 생성 시작");
        var times = emaService.generateDailyScheduledSendTimes();
        emaNotificationScheduler.scheduleDailyNotifications(times);
        log.info("EMA 일일 발송 시간 생성 완료 — {}건 예약됨", times.size());
    }
}
