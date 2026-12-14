package com.hanahearing.account.deposit.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data
@Schema(description = "예치금 입출금 내역 데이터")
public class DepositListData {

	@Schema(description = "예치금 내역 ID")
	private Long depositTransactionId;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "센터명")
	private String franchiseName;

	@Schema(description = "구분(DEPOSIT/SPEND/CANCEL_DEPOSIT)입금/결제/입금취소")
	private String type;

	@Schema(description = "금액")
	private Long amount;

	@Schema(description = "잔액")
	private Long balance;

	@Schema(description = "입금자/사용자명")
	private String name;

	@Schema(description = "일자")
	private LocalDateTime occurredAt;

	@Schema(description = "세금 계산서 발행 여부")
	private String taxInvoiceIssued;

	@Schema(description = "비고")
	private String remarks;

	private String refTablePk;
}
