package com.hanahearing.tradestatement.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.Data;

@Data
public class SearchTradeStatementReq extends PaginationReq {

	@Schema(description = "가맹점ID")
	@NotNull(message = "가맹점ID는 필수입니다.")
	private Integer franchiseId;

	@Schema(description = "시작기간 ex)2025-08-01")
	@NotNull(message = "시작 기간은 필수입니다.")
	private LocalDate startAt;

	@Schema(description = "종료기간")
	@NotNull(message = "종료 기간은 필수입니다.")
	private LocalDate endAt;


}
