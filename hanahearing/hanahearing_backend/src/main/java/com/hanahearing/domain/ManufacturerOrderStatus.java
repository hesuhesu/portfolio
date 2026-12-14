package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * 제조사별 주문 상태 추적 엔티티
 * - 제조사가 주문을 확인하고 처리/보류/취소 상태를 표시한 시점을 기록
 * - 실제 주문 플로우(orders.status)에 영향을 주지 않음
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ManufacturerOrderStatus {

    @Schema(description = "제조사 주문 상태 ID", example = "1")
    private Long manufacturerOrderStatusId;

    @Schema(description = "주문 ID", example = "12345")
    private Long ordersId;

    @Schema(description = "제조사 ID", example = "1")
    private Integer manufacturerId;

    @Schema(description = "조회일시 (주문을 처음 조회한 시각)")
    private LocalDateTime viewedAt;

    @Schema(description = "주문처리일시 (주문처리 버튼 클릭 시각)")
    private LocalDateTime processedAt;

    @Schema(description = "주문보류일시 (주문보류 버튼 클릭 시각)")
    private LocalDateTime holdAt;

    @Schema(description = "주문취소일시 (주문취소 버튼 클릭 시각)")
    private LocalDateTime canceledAt;

    @Schema(description = "생성일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정일시")
    private LocalDateTime updatedAt;
}
