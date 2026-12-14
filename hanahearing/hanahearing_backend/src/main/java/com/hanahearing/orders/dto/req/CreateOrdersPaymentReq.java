package com.hanahearing.orders.dto.req;

import com.hanahearing.domain.OrdersPayment;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
public class CreateOrdersPaymentReq {
    @Schema(description = "결제 금액", example = "170000")
    @NotNull(message = "null이 될 수 없습니다.")
    private Long paymentPrice;

    @Schema(description = "결제 수단 (D(Deposit Payment) : 예치금 결제, P(Payment on Account) : 후입금 결제, C(Credit Card) : 신용 카드)", example = "C")
    @NotEmpty(message = "결제 수단이 필요합니다.")
    @Pattern(regexp = "^(D|P|C)$", message = "결제 수단은 D or C or P만 가능합니다.")
    private String paymentMethod;

    @Schema(description = "결제 상태 (예: F(Finish):완료, C(Cancel):취소, W(Waiting):대기 등)", example = "F")
    @NotEmpty(message = "결제 상태가 필요합니다.")
    @Pattern(regexp = "^(F|C|W)$", message = "결제 수단은 F or C or W만 가능합니다.")
    private String paymentStatus;

    @Schema(description = "결제 후 잔여 예치금", example = "100000")
    private Long remainingDeposit;

    @Schema(description = "세금계산서 발급 여부 Y/N", example = "Y")
    @NotEmpty(message = "세금 계산서 발급여부가 필요합니다.")
    @Pattern(regexp = "^(Y|N)$", message = "세금계산서 발급여부는 Y or N만 가능합니다.")
    private String taxInvoiceIssued;

    /**
     * 예치금 결제 요청 생성
     */
    public static CreateOrdersPaymentReq forDepositPayment(BigDecimal paymentAmount, BigDecimal remainingDeposit, boolean issueTaxInvoice) {
        CreateOrdersPaymentReq request = new CreateOrdersPaymentReq();
        request.setPaymentPrice(paymentAmount.longValue());
        request.setPaymentMethod("D"); // 예치금 결제
        request.setPaymentStatus("F"); // 결제 완료
        request.setRemainingDeposit(remainingDeposit.longValue());
        request.setTaxInvoiceIssued(issueTaxInvoice ? "Y" : "N");
        return request;
    }

    /**
     * 신용카드 결제 요청 생성
     */
    public static CreateOrdersPaymentReq forCreditCardPayment(BigDecimal paymentAmount, boolean issueTaxInvoice) {
        CreateOrdersPaymentReq request = new CreateOrdersPaymentReq();
        request.setPaymentPrice(paymentAmount.longValue());
        request.setPaymentMethod("C"); // 신용카드 결제
        request.setPaymentStatus("F"); // 결제 완료
        request.setRemainingDeposit(0L); // 신용카드 결제는 예치금 잔액 없음
        request.setTaxInvoiceIssued(issueTaxInvoice ? "Y" : "N");
        return request;
    }

    /**
     * 후입금 결제 요청 생성
     */
    public static CreateOrdersPaymentReq forPostpaidPayment(BigDecimal paymentAmount, boolean issueTaxInvoice) {
        CreateOrdersPaymentReq request = new CreateOrdersPaymentReq();
        request.setPaymentPrice(paymentAmount.longValue());
        request.setPaymentMethod("P"); // 후입금 결제
        request.setPaymentStatus("F"); // 결제 완료
        request.setRemainingDeposit(0L); // 후입금 결제는 예치금 잔액 없음
        request.setTaxInvoiceIssued(issueTaxInvoice ? "Y" : "N");
        return request;
    }

    public OrdersPayment toEntity(Long ordersId) {
        return OrdersPayment.builder()
                .ordersId(ordersId)
                .paymentPrice(this.paymentPrice)
                .paymentMethod(this.paymentMethod)
                .paymentStatus(this.paymentStatus)
                .paymentAt(LocalDateTime.now())
                .remainingDeposit(this.remainingDeposit)
                .taxInvoiceIssued(this.taxInvoiceIssued)
                .build();
    }
}
