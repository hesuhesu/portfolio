package com.hanahearing.customer.service.callai.application;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/** 통화 AI 분류 복구 스케줄 */
@Component
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
@ConditionalOnProperty(prefix = "call-ai.recovery", name = "enabled", havingValue = "true",
		matchIfMissing = true)
public class CallAiClassificationRecoveryScheduler {

	private final CallAiClassificationRecoveryService recoveryService;

	@Scheduled(cron = "${call-ai.recovery.scheduler-cron:0 */2 * * * *}")
	public void runRecovery() {
		recoveryService.recover();
	}
}
