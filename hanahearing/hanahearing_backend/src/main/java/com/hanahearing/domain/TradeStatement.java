package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class TradeStatement {


	@Schema(description = "명세서 ID")
	private Long tradeStatementId;
	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "청구 대상 월(해당 월의 1일)")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate statementMonth;

	@Schema(description = "발행 여부(Y/N)")
	private String issuedFlag;

	@Schema(description = "발행일시")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime issuedAt;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "총 수량")
	private Integer totalQuantity;

	@Schema(description = "총 공급가액")
	private Long supplyTotal;

	@Schema(description = "총 세액")
	private Long taxTotal;

	@Schema(description = "총 금액")
	private Long amountTotal;

	@Schema(description = "보청기 로열티 총 금액")
	private Integer royaltyTotal;
}
