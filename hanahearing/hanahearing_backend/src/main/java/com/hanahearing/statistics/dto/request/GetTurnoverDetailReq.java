package com.hanahearing.statistics.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@EqualsAndHashCode(callSuper = true)
@Schema(description = "매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class GetTurnoverDetailReq extends PaginationReq {

	@Schema(description = "가맹점ID (전체=-1, 본부=0 또는 9999, 특정 가맹점=해당 ID)")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = -1, message = "가맹점 ID가 올바르지 않습니다.")
	private Long franchiseId;

	@Schema(description = "검색 시작 일자, 선택한 연월 내에서 day만 선택 가능")
	@NotNull(message = "검색 시작 일자가 없습니다.")
	private String startAt;

	@Schema(description = "검색 종료 일자, 선택한 연월 내에서 day만 선택 가능")
	@NotNull(message = "검색 종료 일자가 없습니다.")
	private String endAt;

	@Schema(description = "1-매입 / 2-매출", hidden = true)
	private Long type;

	@Schema(description = "엑셀 추출 여부", hidden = true)
	private Boolean excel = false;

	@Schema(description = "보청기")
	private Boolean hearingAidInclude = false;

	@Schema(description = "보청기 외")
	private Boolean hearingAidExclude = false;

	@Schema(description = "수리")
	private Boolean repair = false;

	public GetTurnoverDetailReq(int pageNo, Long franchiseId, String startAt, String endAt,
			Long type, Boolean hearingAidInclude, Boolean hearingAidExclude, Boolean repair) {
		super(pageNo);
		this.franchiseId = franchiseId;
		this.startAt = startAt;
		this.endAt = endAt;
		this.type = type;
		this.excel = false;
		this.hearingAidInclude = hearingAidInclude;
		this.hearingAidExclude = hearingAidExclude;
		this.repair = repair;
	}
}
