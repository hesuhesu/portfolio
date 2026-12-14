package com.hanahearing.customer.service.callai.application;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

/** 재배포 직후 최대 스케줄 주기를 기다리지 않고 복구 1회 */
@Component
@RequiredArgsConstructor
@Slf4j
@ConditionalOnProperty(prefix = "call-ai.recovery", name = "enabled", havingValue = "true",
		matchIfMissing = true)
public class CallAiClassificationRecoveryStartupListener {

	private final CallAiClassificationRecoveryService recoveryService;

	@EventListener(ApplicationReadyEvent.class)
	public void onReady() {
		log.info("[call-ai] running recovery sweep on startup");
		recoveryService.recover();
	}
}
