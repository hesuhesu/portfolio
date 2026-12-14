package com.hanahearing.statistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 업무 현황 일별 차트 조회 req")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetCustomerTaskDailyReq {

	@Schema(description = "가맹점ID, -1·0·null이면 전체 조회, 9999 본부")
	private Long franchiseId;

	@Schema(description = "기간 시작, 빈 문자열이거나 null이면 전체 조회")
	private String startDate;

	@Schema(description = "기간 종료, 빈 문자열이거나 null이면 전체 조회")
	private String endDate;

	@Schema(description = "정렬, 0:오름차순, 1:내림차순")
	@Min(value = 0, message = "올바르지 않은 정렬입니다.")
	@Max(value = 1, message = "올바르지 않은 정렬입니다.")
	private Long sort = 0L;
}