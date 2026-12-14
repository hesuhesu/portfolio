package com.hanahearing.product.bulkupdate.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.EqualsAndHashCode;

/** 일괄적용 작업 목록 조회 요청 */
@Data
@EqualsAndHashCode(callSuper = true)
public class ProductBulkUpdateListReq extends PaginationReq {

	@Schema(description = "작업 상태 필터")
	private String status;

	@Schema(description = "작업 설명 (부분 일치)")
	private String description;

	@Schema(description = "검색어 (상품명, 제조사 부분 일치)")
	private String keyword;

	@Schema(description = "수행예정일·수행일 시작 (yyyy-MM-dd). SCHEDULED는 scheduled_at, IMMEDIATE는 started_at/created_at")
	private String startDate;

	@Schema(description = "수행예정일·수행일 종료 (yyyy-MM-dd). SCHEDULED는 scheduled_at, IMMEDIATE는 started_at/created_at")
	private String endDate;

}
