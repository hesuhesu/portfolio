package com.hanahearing.orders.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
@Schema(description = "예치금 결제 처리 응답")
public class OrderDepositPaymentRes {

    @Schema(description = "주문 ID", example = "123")
    private Long ordersId;

    @Schema(description = "결제 ID", example = "456")
    private Long paymentId;

    @Schema(description = "예치금 거래 ID", example = "789")
    private Long depositTransactionId;

    @Schema(description = "결제 후 잔여 예치금", example = "1500000")
    private BigDecimal remainingDeposit;

    @Schema(description = "세금계산서 발행 여부", example = "Y")
    private String taxInvoiceIssued;

    @Schema(description = "세금계산서 번호", example = "2024010100001")
    private String taxInvoiceNo;

    @Schema(description = "결제 상태", example = "F")
    private String paymentStatus;

    @Schema(description = "결제 방법", example = "D")
    private String paymentMethod;

    @Schema(description = "결제 금액", example = "500000")
    private BigDecimal paymentAmount;
}