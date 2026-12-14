package com.hanahearing.product.scheduler;

import com.hanahearing.product.bulkupdate.service.ProductBulkUpdateService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;

/** 예약 일괄적용 작업 1분 폴링 실행 */
@Configuration
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
public class ProductBulkUpdateScheduler {

	private final ProductBulkUpdateService productBulkUpdateService;

	/** 매 분 0초 — scheduled_at이 도래한 PENDING 예약 작업 실행 */
	@Scheduled(cron = "0 * * * * *")
	public void runDueScheduledBulkUpdates() {
		productBulkUpdateService.processDueScheduledBulkUpdates();
	}}
