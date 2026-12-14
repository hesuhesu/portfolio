package com.hanahearing.statistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 등록 현황 차트 조회 req")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetCustomerRegisterStatReq {

	@Schema(description = "기간 시작")
	@NotNull(message = "검색 시작 일자가 없습니다.")
	private String startDate;

	@Schema(description = "기간 종료")
	@NotNull(message = "검색 종료 일자가 없습니다.")
	private String endDate;

	@Schema(description = "정렬, 0: 기본 정렬(정렬 해제 상태), 1:오름차순, 2:내림차순")
	@Min(value = 0, message = "올바르지 않은 정렬입니다.")
	@Max(value = 2, message = "올바르지 않은 정렬입니다.")
	private Long sort = 0L;
}
