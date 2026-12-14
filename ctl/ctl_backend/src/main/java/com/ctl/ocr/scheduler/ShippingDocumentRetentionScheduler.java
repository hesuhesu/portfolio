package com.ctl.ocr.scheduler;

import com.ctl.ocr.service.ShippingDocumentRetentionService;
import java.time.LocalDate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * 선적서류 파일 보관 기간 만료 시 디스크 파일 삭제 및 shipping_documents soft delete.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ShippingDocumentRetentionScheduler {

    private final ShippingDocumentRetentionService shippingDocumentRetentionService;

    /** file.cron / file.zone (yml) */
    @Scheduled(cron = "${file.cron}", zone = "${file.zone}")
    public void cleanupExpiredShippingDocuments() {
        log.info("선적서류 보관 정리 스케줄 시작");
        shippingDocumentRetentionService.cleanupExpiredDocuments(LocalDate.now());
    }
}
