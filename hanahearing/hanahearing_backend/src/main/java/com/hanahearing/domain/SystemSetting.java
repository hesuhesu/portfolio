package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data

public class SystemSetting {

	@Schema(description = "설정 고유 ID")
	private int settingId;

	@Schema(description = "세금계산서 발행일자(예치금)")
	private int taxInvoiceIssueDay;

	@Schema(description = "건강보험공단 팩스 번호")
	private String healthInsuranceFax;

	@Schema(description = "카드 수수료 (%)")
	private double cardFeeRate;

	@Schema(description = "청구서 발행일자(세금계산서 발행일자-후입금)")
	private int billIssueDay;

	@Schema(description = "월간 거래명세서 발행일자")
	private int monthlyTransactionIssueDay;

	@Schema(description = "생성일시",hidden = true)
	private LocalDateTime createdAt;


}
