package com.ctl.daily.scheduler;

import com.ctl.daily.service.DailyReportMailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class DailyReportMailScheduler {

    private final DailyReportMailService dailyReportMailService;

    @Scheduled(cron = "${daily-report.scheduler.cron}")
    public void run() {
        log.info("데일리 리포트 메일 스케줄러 시작");
        dailyReportMailService.fetchAndUploadDailyReports();
        log.info("데일리 리포트 메일 스케줄러 종료");
    }
}
