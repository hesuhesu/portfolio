package com.hanahearing.statistics.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@EqualsAndHashCode(callSuper = true)
@Schema(description = "매출입 통계 상품 가맹점 별 마진율 조회 req")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetMarginFranchiseReq extends PaginationReq {

	@Schema(description = "가맹점ID, -1: 전체 조회")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = -1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

	@Schema(description = "기간 시작, 빈 문자열이나 null일 경우 기간 시작 연월 지정 안함")
	private String startDate;

	@Schema(description = "기간 종료, 빈 문자열이나 null일 경우 기간 종료 연월 지정 안함")
	private String endDate;

	@Schema(description = "정렬, 0: 기본 정렬(정렬 해제 상태), 1:판매액-오름차순, 2:판매액-내림차순, 3:마진-오름차순, 4:마진-내림차순")
	@Min(value = 0, message = "올바르지 않은 정렬입니다.")
	@Max(value = 4, message = "올바르지 않은 정렬입니다.")
	private Long sort = 0L;

	@Schema(description = "차트 데이터 파라미터", hidden = true)
	private boolean chartFlag;
}
