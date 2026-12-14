package com.hanahearing.hqinvoicestatement.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SearchInvoiceReq extends PaginationReq {

	@Schema(description = "담당 매장 ID")
	private Long franchiseId;

	@Schema(description = "시작일 (yyyy-MM-dd)", example = "2025-01-01")
	@NotNull(message = "시작 기간은 필수입니다.")
	private String fromDate;

	@Schema(description = "종료일 (yyyy-MM-dd)", example = "2025-12-31")
	@NotNull(message = "종료 기간은 필수입니다.")
	private String toDate;

}
