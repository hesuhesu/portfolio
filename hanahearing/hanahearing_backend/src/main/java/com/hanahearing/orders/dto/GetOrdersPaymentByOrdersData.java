package com.hanahearing.orders.dto;

import com.hanahearing.domain.OrdersPayment;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Optional;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetOrdersPaymentByOrdersData {
    @Schema(description = "주문 결제 ID")
    private Long ordersPaymentId;

    @Schema(description = "주문 PK", example = "")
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

    @Schema(description = "세금 계산서 발급")
    private String taxInvoiceIssued;

    @Schema(description = "세금 계산서 발급")
    private String taxInvoiceIssuedExplain;

    public static GetOrdersPaymentByOrdersData fromEntity(OrdersPayment ordersPayment) {
        if (ordersPayment == null){
            return new GetOrdersPaymentByOrdersData();
        }

        String taxInvoiceIssuedExplain = Optional.ofNullable(ordersPayment.getTaxInvoiceIssued())
                .map(val -> val.equals("Y") ? "발급" : "미발급")
                .orElse("");

        return GetOrdersPaymentByOrdersData.builder()
                .ordersPaymentId(ordersPayment.getOrdersPaymentId())
                .ordersId(ordersPayment.getOrdersId())
                .paymentPrice(ordersPayment.getPaymentPrice())
                .paymentMethod(ordersPayment.getPaymentMethod())
                .paymentStatus(ordersPayment.getPaymentStatus())
                .paymentAt(ordersPayment.getPaymentAt())
                .remainingDeposit(ordersPayment.getRemainingDeposit())
                .taxInvoiceIssued(ordersPayment.getTaxInvoiceIssued())
                .taxInvoiceIssuedExplain(taxInvoiceIssuedExplain)
                .build();
    }
}
