package com.hanahearing.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 팩스 적합차수 전송 로그
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FaxFittingOrderLog {
    private Long faxFittingOrderLogId;
    private Long saleId;  // 판매 ID (orders_id에서 변경)
    private Integer insuranceDocumentId;
    private Integer fittingOrder;
    private Integer franchiseId;
    private String sendKey;
    private String fileKeys;
    private Integer fileCount;
    private String status;
    private LocalDateTime transmittedAt;
    private String errorMessage;
    private LocalDateTime createdAt;
}