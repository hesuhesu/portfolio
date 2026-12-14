package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 제조사별 주문 상품 상태 추적 엔티티
 * - 상품(orders_item) 단위로 상태 관리
 * - 처리/보류/취소는 배타적 (가장 최근 타임스탬프가 현재 상태)
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ManufacturerOrderItemStatus {

    @Schema(description = "제조사 주문 상품 상태 ID", example = "1")
    private Long manufacturerOrderItemStatusId;

    @Schema(description = "주문 상품 ID", example = "12345")
    private Long ordersItemId;

    @Schema(description = "제조사 ID", example = "1")
    private Integer manufacturerId;

    @Schema(description = "상태 처리 사용자 ID (관리자 처리 시만 값 존재)")
    private Integer userId;

    @Schema(description = "조회일시 (상품을 처음 조회한 시각)")
    private LocalDateTime viewedAt;

    @Schema(description = "처리 클릭 시점")
    private LocalDateTime processedAt;

    @Schema(description = "보류 클릭 시점")
    private LocalDateTime holdAt;

    @Schema(description = "취소 클릭 시점")
    private LocalDateTime canceledAt;

    @Schema(description = "취소 사유")
    private String cancelReason;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정일시")
    private LocalDateTime updatedAt;

    /**
     * 현재 상태 판단 (가장 최근 타임스탬프 기준)
     * @return "processed", "hold", "canceled", null(미처리)
     */
    public String getCurrentStatus() {
        LocalDateTime maxTime = null;
        String status = null;

        if (processedAt != null && (maxTime == null || processedAt.isAfter(maxTime))) {
            maxTime = processedAt;
            status = "processed";
        }
        if (holdAt != null && (maxTime == null || holdAt.isAfter(maxTime))) {
            maxTime = holdAt;
            status = "hold";
        }
        if (canceledAt != null && (maxTime == null || canceledAt.isAfter(maxTime))) {
            status = "canceled";
        }
        return status;
    }

    /**
     * 미확인 여부
     * @return viewed_at이 NULL이면 true
     */
    public boolean isUnviewed() {
        return viewedAt == null;
    }
}
