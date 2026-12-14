package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class TradeStatementLine {

	@Schema(description = "명세서 항목 ID")
	private Long tradeStatementLineId;

	@Schema(description = "명세서 ID")
	private Long tradeStatementId;

	@Schema(description = "명세서 항목 날짜")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate lineDate;

	public String getLineDateString() {
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");

		return getLineDate().format(formatter);
	}


	@Schema(description = "출처 구분 / 1.ORDER, 2.INVOICE")
	private String sourceType;
	@Schema(description = "출처글 id")
	private Long sourceId;
	@Schema(description = "출처 항목 id")
	private Long sourceItemId;
	@Schema(description = "설명")
	private String description;


	@Schema(description = "세금 유형 / 1.과세, 2.영세")
	private String taxType;
	@Schema(description = "수량")
	private Integer quantity;
	@Schema(description = "단가")
	private Long unitPrice;
	@Schema(description = "공급가")
	private Long supplyAmount;
	@Schema(description = "세액")
	private Long taxAmount;
	@Schema(description = "금액")
	private Long amount;
	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyalty;
	@Schema(description = "보청기 로열티 금액")
	private Integer hearingAidRoyaltySum;

	@Schema(description = "수정사유 / CANCEL, MODIFY_DIFF")
	private String adjustReason;
	@Schema(description = "보정월")
	private LocalDate adjustRefMonth;

	@Schema(description = "NO(인덱스)")
	private Integer no;

	@Schema(description = "상품명", hidden = true)
	private String productName;

	@Schema(description = "제조사명", hidden = true)
	private String manufacturerName;

	@Schema(description = "담당자명", hidden = true)
	private String endUserName;

	@Schema(hidden = true)
	@JsonIgnore
	private LocalDate originalAt;

}
