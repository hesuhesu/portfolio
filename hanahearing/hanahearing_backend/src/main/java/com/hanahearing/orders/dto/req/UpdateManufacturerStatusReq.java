package com.hanahearing.orders.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 제조사 주문 상태 업데이트 요청 DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateManufacturerStatusReq {

    @Schema(
        description = "상태 타입",
        example = "processed",
        allowableValues = {"processed", "hold", "canceled"}
    )
    @NotNull(message = "상태 타입은 필수입니다")
    @Pattern(
        regexp = "processed|hold|canceled",
        message = "유효하지 않은 상태 타입입니다. processed, hold, canceled 중 하나를 선택하세요"
    )
    private String statusType;

    @Schema(
        description = "취소 사유 (상태 타입이 'canceled'일 때 필수)",
        example = "재고 부족으로 인한 취소"
    )
    private String cancelReason;
}
