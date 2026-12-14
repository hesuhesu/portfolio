package com.hanahearing.insurance.scheduler;

import com.hanahearing.domain.FaxResendLog;
import com.hanahearing.insurance.mapper.FaxResendLogMapper;
import com.hanahearing.insurance.service.FaxService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;

import java.util.List;

/**
 * fax_resend_log 중 SENDING 상태 건에 대해 30분마다 바로빌 상태를 조회하여
 * COMPLETED/FAILED로 반영하는 스케줄러.
 */
@Configuration
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
public class FaxResendLogSyncScheduler {

    private static final int SYNC_BATCH_LIMIT = 200;

    private final FaxResendLogMapper faxResendLogMapper;
    private final FaxService faxService;

    /**
     * 1시간마다 실행. SENDING 상태이며 전송 시점 5분 경과 건을 바로빌에 조회 후 DB 갱신.
     */
    @Scheduled(cron = "0 0 * * * *")
    public void syncSendingFaxStatus() {
        List<FaxResendLog> sendingLogs = faxResendLogMapper.findSendingLogsForSync(SYNC_BATCH_LIMIT);
        if (sendingLogs.isEmpty()) {
            return;
        }
        log.info("팩스 재전송 로그 상태 동기화 시작 - SENDING 건수: {}", sendingLogs.size());

        for (FaxResendLog entry : sendingLogs) {
            String sendKey = entry.getSendKey();
            try {
                faxService.getFaxStatus(sendKey);
            } catch (Exception e) {
                // getFaxStatus 내부에서 이미 fax_resend_log 갱신 후 예외 발생하므로, 로그만 남기고 계속 진행
                log.debug("팩스 상태 조회 - sendKey: {}, message: {}", sendKey, e.getMessage());
            }
        }
        log.info("팩스 재전송 로그 상태 동기화 완료 - 조회 건수: {}", sendingLogs.size());
    }
}
