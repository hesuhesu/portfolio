package com.ctl.ocr.service;

import com.ctl.common.entity.ShippingDocuments;
import com.ctl.common.storage.FileStorageService;
import com.ctl.ocr.mapper.ShippingDocumentMapper;
import java.time.LocalDate;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class ShippingDocumentRetentionService {

    private final ShippingDocumentMapper shippingDocumentMapper;
    private final FileStorageService fileStorageService;

    @Value("${file.retention-days:7}")
    private int retentionDays;

    public RetentionCleanupResult cleanupExpiredDocuments(LocalDate today) {
        LocalDate cutoffDate = today.minusDays(retentionDays);
        List<ShippingDocuments> targets = shippingDocumentMapper.findActiveDocumentsCreatedOnOrBefore(cutoffDate);

        int deletedFileCount = 0;
        int markedDeleteCount = 0;
        int skippedCount = 0;

        for (ShippingDocuments document : targets) {
            try {
                RetentionProcessResult result = processOne(document);
                if (result.fileDeleted()) {
                    deletedFileCount++;
                }
                if (result.markedDeleted()) {
                    markedDeleteCount++;
                } else {
                    skippedCount++;
                }
            } catch (Exception e) {
                skippedCount++;
                log.error(
                        "선적서류 보관 정리 실패: id={}, fileUrl={}",
                        document.getId(),
                        document.getFileUrl(),
                        e
                );
            }
        }

        log.info(
                "선적서류 보관 정리 완료 — cutoffDate={}, targetCount={}, fileDeleted={}, markedDelete={}, skipped={}",
                cutoffDate,
                targets.size(),
                deletedFileCount,
                markedDeleteCount,
                skippedCount
        );

        return new RetentionCleanupResult(
                cutoffDate,
                targets.size(),
                deletedFileCount,
                markedDeleteCount,
                skippedCount
        );
    }

    private RetentionProcessResult processOne(ShippingDocuments document) {
        boolean fileDeleted = fileStorageService.deleteByFileUrl(document.getFileUrl());
        if (!fileDeleted) {
            log.warn(
                    "선적서류 보관 정리 — 파일 없음, DB soft delete만 진행: id={}, fileUrl={}",
                    document.getId(),
                    document.getFileUrl()
            );
        }

        int updated = shippingDocumentMapper.markShippingDocumentAsDeleted(document.getId());
        return new RetentionProcessResult(fileDeleted, updated > 0);
    }

    public record RetentionCleanupResult(
            LocalDate cutoffDate,
            int targetCount,
            int deletedFileCount,
            int markedDeleteCount,
            int skippedCount
    ) {
    }

    public record RetentionProcessResult(
            boolean fileDeleted,
            boolean markedDeleted
    ) {
    }
}
