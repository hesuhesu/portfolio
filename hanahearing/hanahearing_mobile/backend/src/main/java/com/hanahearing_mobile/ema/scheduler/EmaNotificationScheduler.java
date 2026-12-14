package com.hanahearing_mobile.ema.scheduler;

import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.notification.FcmService;
import com.hanahearing_mobile.ema.domain.EmaDailyScheduledSendTime;
import com.hanahearing_mobile.ema.repository.EmaRepository;
import jakarta.annotation.PostConstruct;
import java.time.Instant;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.TaskScheduler;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@Profile("!test")
@RequiredArgsConstructor
public class EmaNotificationScheduler {

    private final EmaRepository emaRepository;
    private final MoAppCodeAuthMapper moAppCodeAuthMapper;
    private final FcmService fcmService;
    private final TaskScheduler taskScheduler;

    @PostConstruct
    public void recoverScheduledNotifications() {
        List<EmaDailyScheduledSendTime> unsent = emaRepository.findUnsentScheduledSendTimes();
        int recovered = 0;
        for (EmaDailyScheduledSendTime time : unsent) {
            if (time.getSendTime().isAfter(java.time.LocalDateTime.now())) {
                scheduleNotification(time);
                recovered++;
            }
        }
        log.info("EMA notification recovery — recovered {} future schedules", recovered);
    }

    public void scheduleDailyNotifications(List<EmaDailyScheduledSendTime> times) {
        for (EmaDailyScheduledSendTime time : times) {
            scheduleNotification(time);
        }
        log.info("EMA notification scheduled — {} times registered", times.size());
    }

    private void scheduleNotification(EmaDailyScheduledSendTime time) {
        Instant instant = time.getSendTime().atZone(ZoneId.systemDefault()).toInstant();
        taskScheduler.schedule(() -> sendNotification(time), instant);
    }

    private void sendNotification(EmaDailyScheduledSendTime scheduledTime) {
        log.info("EMA notification sending — dailySequence: {}, sendTime: {}",
                scheduledTime.getDailySequence(), scheduledTime.getSendTime());

        List<String> tokens = moAppCodeAuthMapper.selectActiveFcmTokens();
        if (tokens.isEmpty()) {
            log.info("No active FCM tokens — skip");
            emaRepository.markNotificationSent(scheduledTime.getDailySequence(), scheduledTime.getSendTime());
            return;
        }

        // 알림 탭 시 청취 기록 설문 화면으로 바로 진입 (RN 이 웹 베이스 + 경로로 조합)
        Map<String, String> data = Map.of(
                "type", "EMA_NOTIFICATION",
                "dailySequence", String.valueOf(scheduledTime.getDailySequence()),
                "click_action", "/home/listening-record/survey"
        );

        fcmService.sendAll(tokens,
                "청취기록",
                "청취 기록 시간이예요!\n간단히 답변하고 250원 적립!\n1시간 이내 유효해요.",
                data);
        emaRepository.markNotificationSent(scheduledTime.getDailySequence(), scheduledTime.getSendTime());
        log.info("EMA notification sent — dailySequence: {}", scheduledTime.getDailySequence());
    }
}
