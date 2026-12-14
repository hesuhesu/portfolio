package com.hanahearing.van.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "판매 상세 결제 Item Data")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentItemData {

	@Schema(description = "결제 히스토리 ID")
	private Long salesPurchaseHistoryId;

	@Schema(description = "결제 방식")
	private String payType;

	@Schema(description = "결제 내용")
	private String payMethod;

	@Schema(description = "결제 금액")
	private Long payAmount;

	@Schema(description = "영세 결제 금액")
	private Long paidAmountNoTax;

	@Schema(description = "과세 결제 금액")
	private Long paidAmountTax;

	@Schema(description = "결제 일시")
	private LocalDateTime payDate;

	@Schema(description = "수정 결제 일시")
	private LocalDateTime modifiedPayDate;

	@Schema(description = "결제 취소 일시")
	private LocalDateTime cancellationDate;

	@Schema(description = "결제 상태, false = 결제 완료, true = 취소")
	private boolean payStatus;

	public String getPayStatusName() {
		if (isPayStatus()) {
			return "결제 취소";
		} else {
			return "결제 완료";
		}
	}

	@Schema(description = "결제 할부 개월")
	private String payInstallmentMonth;

	@Schema(description = "결제 승인번호")
	private String payApprovalNo;

	@Schema(description = "결제 고유번호")
	private String payUniqueNo;

	@Schema(description = "결제 방법 - 1: 신용카드, 2: 현금")
	private Integer paymentType;

	@Schema(description = "결제 방법명")
	public String getPaymentTypeName() {
		switch (getPaymentType()) {
			case 1:
				return "신용카드";
			case 2:
				return "현금";
			default:
				return "";
		}
	}
}
