package com.hanahearing.statistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(분리보기) req")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GetTurnoverDetailDualReq {

	@Schema(description = "가맹점ID")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = -1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

	@Schema(description = "검색 시작 일자, 선택한 연월 내에서 day만 선택 가능")
	@NotNull(message = "검색 시작 일자가 없습니다.")
	private String startAt;

	@Schema(description = "검색 종료 일자, 선택한 연월 내에서 day만 선택 가능")
	@NotNull(message = "검색 종료 일자가 없습니다.")
	private String endAt;

	@Schema(description = "페이지네이션 페이지 당 데이터 갯수", example = "10")
	@Positive
	private int limit = 10;

	@Schema(description = "페이지네이션 매입목록 페이지")
	@Positive
	private int pageNoPurchase = 1;

	@Schema(description = "페이지네이션 매출목록 페이지")
	@Positive
	private int pageNoSale = 1;

	@Schema(description = "보청기")
	private Boolean hearingAidInclude = false;

	@Schema(description = "보청기 외")
	private Boolean hearingAidExclude = false;

	@Schema(description = "수리")
	private Boolean repair = false;

	@Schema(description = "정렬 컬럼 키(FE camelCase). 도메인 화이트리스트만 허용")
	private String sortBy;

	@Schema(description = "정렬 방향", example = "asc", allowableValues = {"asc", "desc"})
	private String sortDir;

	@Schema(hidden = true)
	public int getOffsetPurchase() {
		return (pageNoPurchase - 1) * limit;
	}

	@Schema(hidden = true)
	public int getOffsetSale() {
		return (pageNoSale - 1) * limit;
	}
}
