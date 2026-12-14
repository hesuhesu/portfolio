package com.hanahearing.common;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public class PaginationReq {

	@Schema(description = "페이지네이션 페이지 당 데이터 갯수", example = "10")
	@Positive
	private int limit = 10;

	@Schema(description = "페이지네이션 현재 페이지 번호", example = "1")
	@Positive
	private int pageNo = 1;

	@Schema(description = "정렬 컬럼 키(FE camelCase). 도메인 화이트리스트만 허용")
	private String sortBy;

	@Schema(description = "정렬 방향", example = "asc", allowableValues = {"asc", "desc"})
	private String sortDir;

	/** MyBatis ${orderBy} 용 — Service에서 ListSortUtils로 세팅 */
	@Schema(hidden = true)
	private String orderBy;

	@Schema(hidden = true)
	public int getOffset() {
		return (pageNo - 1) * limit;
	}

	public PaginationReq(int pageNo) {
		this.pageNo = pageNo;
	}
}