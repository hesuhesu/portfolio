package com.hanahearing.hqprocesshistory.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SearchHqProcessHistoryReq extends PaginationReq {


	@Schema(description = "담당 매장 ID")
	private Integer franchiseId;

	@Schema(description = "구분 / 1.주문처리, 2.반품처리, 3.계정승인, 4.1:1문의, 5.청구서처리")
	private String type;

	@Schema(description = "시작일 (yyyy-MM-dd)", example = "2025-01-01")
	@NotNull(message = "시작 기간은 필수입니다.")
	private String fromDate;

	@Schema(description = "종료일 (yyyy-MM-dd)", example = "2025-12-31")
	@NotNull(message = "종료 기간은 필수입니다.")
	private String toDate;

	@Schema(description = "담당자 id")
	private Integer chargeId;



}
