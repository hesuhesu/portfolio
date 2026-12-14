package com.hanahearing.orders.kginicis.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PgCancelReq {
    @Schema(description = "주문 ID", example = "")
    @NotNull(message = "주문 ID는 null일 수 없습니다.")
    private Long ordersId;

    @Schema(description = "전체인지, true면 전체", example = "true")
    @NotNull(message = "isWhole이 필요합니다.")
    private Boolean isWhole;

    @Schema(description = "부분 취소 시, 취소를 원하는 가격", example = "1000")
    @NotNull(message = "부분 취소 시 주문 취소 희망 금액이 필요합니다.")
    private Long price;

    @Schema(description = "취소 사유", example = "고객의 변심으로 인한 환불")
    @NotNull(message = "취소 사유가 필요합니다.")
    private String reason;
}
