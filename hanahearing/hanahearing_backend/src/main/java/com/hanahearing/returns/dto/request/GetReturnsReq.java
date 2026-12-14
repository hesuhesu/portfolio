package com.hanahearing.returns.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;


@EqualsAndHashCode(callSuper = true)
@Schema(description = "반품 목록 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetReturnsReq extends PaginationReq {

	@Schema(description = "가맹점 id")
	private Long franchiseId;

	@Schema(description = "시작 판매 기간")
	private String startDate;

	@Schema(description = "종료 판매 기간")
	private String endDate;

	@Schema(description = "검색어\nplaceholder = 고객명, 상품명")
	private String keyword;

	private boolean hearingAidExclude = true;
	private boolean hearingAidInclude = true;
}
