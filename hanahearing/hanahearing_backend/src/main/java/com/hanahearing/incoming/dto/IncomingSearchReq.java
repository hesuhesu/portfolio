package com.hanahearing.incoming.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Schema(description = "입고 목록 검색 조건")
@Data
public class IncomingSearchReq extends PaginationReq {

	@Schema(description = "검색어", example = "테스트")
	private String keyword;

	@Schema(description = "시작일 (yyyy-MM-dd)", example = "2024-01-01")
	private String fromDate;

	@Schema(description = "종료일 (yyyy-MM-dd)", example = "2024-12-31")
	private String toDate;

	@Schema(description = "가맹점 ID", example = "1")
	private int franchiseId;

	@Schema(description = "발주번호", example = "PO20240401-001")
	private String orderCode;
}
