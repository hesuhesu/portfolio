package com.hanahearing.repair.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;


@EqualsAndHashCode(callSuper = true)
@Schema(description = "수리 목록 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetRepairListReq extends PaginationReq {

	@Schema(description = "가맹점 id")
	private Long franchiseId;

	@Schema(description = "수리 분류, INHOUSE - 자사 수리 / FACTORY - 제조사 수리, null 혹은 빈 문자열일 경우 전체 검색")
	private String repairType;

	@Schema(description = "시작 판매 기간")
	private String startDate;

	@Schema(description = "종료 판매 기간")
	private String endDate;

	@Schema(description = "검색어\nplaceholder = 고객명, 상품명")
	private String keyword;

	@Schema(hidden = true)
	private Boolean excel = false;

	private boolean hearingAidExclude = true;
	private boolean hearingAidInclude = true;
}
