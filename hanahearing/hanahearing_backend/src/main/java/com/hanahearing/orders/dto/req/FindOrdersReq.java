package com.hanahearing.orders.dto.req;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class FindOrdersReq extends PaginationReq {

	@Schema(description = "가맹점 Id (전체는 -1, 본부는 0, 특정 가맹점은 해당 ID)", example = "-1")
	private Integer franchiseId;

	@Schema(description = "시작일 (yyyy-MM-dd)", example = "2025-01-01")
	@NotNull(message = "시작 기간은 필수입니다.")
	private String fromDate;

	@Schema(description = "종료일 (yyyy-MM-dd)", example = "2025-12-31")
	@NotNull(message = "종료 기간은 필수입니다.")
	private String toDate;

	@Schema(description = "상품명, 제조사명 like 검색", example = " ")
	private String keyword;

	@Schema(description = "상품명 like 검색", example = " ")
	private String orderCode;

	private boolean excel = false;

	private boolean hearingAidExclude = true;
	private boolean hearingAidInclude = true;
}
