package com.hanahearing.tradestatement.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.Data;

@Data
public class TradeStatementListData {

	@Schema(description = "명세서 ID")
	private Long tradeStatementId;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "제목")
	private String title;

	@Schema(description = "발행 여부(Y/N)")
	private String issuedFlag;

	@Schema(description = "발행일자")
	private String issueDate;


}
