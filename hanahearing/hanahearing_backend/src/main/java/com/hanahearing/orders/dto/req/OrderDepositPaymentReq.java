package com.hanahearing.orders.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Schema(description = "예치금 결제 처리 요청")
public class OrderDepositPaymentReq {

    @Schema(description = "지점 ID", example = "1", required = true)
    private Long franchiseId;

    @Schema(description = "주문 ID", example = "123", required = true)
    private Long ordersId;

    @Schema(description = "결제 금액", example = "500000", required = true)
    private BigDecimal paymentAmount;

    @Schema(description = "사용자 ID", example = "5", required = true)
    private Long userId;

    @Schema(description = "세금계산서 발행 여부", example = "true", required = true)
    private boolean issueTaxInvoice;

    @Schema(description = "세금계산서 발행 사유", example = "주문 결제")
    private String taxInvoiceReason;
}