package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@Builder
public class OrdersPayment {
    @Schema(description = "주문 결제 ID")
    private Long ordersPaymentId;

    @Schema(description = "주문 PK")
    private Long ordersId;

    @Schema(description = "결제 금액")
    private Long paymentPrice;

    @Schema(description = "결제 수단")
    private String paymentMethod;

    @Schema(description = "결제 상태")
    private String paymentStatus;

    @Schema(description = "결제 일시")
    private LocalDateTime paymentAt;

    @Schema(description = "결제 후 잔여 예치금")
    private Long remainingDeposit;

    @Schema(description = "세금계산서 발급 여부")
    private String taxInvoiceIssued;

    @Schema(description = "세금계산서 번호")
    private String taxInvoiceNo;

    @Schema(description = "생성 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "삭제 여부")
    private Boolean isDeleted;

    @Schema(description = "삭제 일시")
    private LocalDateTime deletedAt;
}
