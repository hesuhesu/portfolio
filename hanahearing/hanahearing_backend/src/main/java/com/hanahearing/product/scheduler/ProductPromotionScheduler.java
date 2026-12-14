package com.hanahearing.product.scheduler;

import com.hanahearing.product.service.ProductService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;

/** 프로모션·제조사 프로모션 종료일이 지난 상품의 플래그 일괄 종료 */
@Configuration
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
public class ProductPromotionScheduler {

	private final ProductService productService;

	/** 매일 0시 1분 — 종료일이 지난 가맹점·제조사 프로모션 플래그 false */
	@Scheduled(cron = "0 1 0 * * *")
	public void expireEndedPromotions() {
		log.info("프로모션 만료 스케줄러 실행");
		productService.expireEndedPromotions();
	}
}
