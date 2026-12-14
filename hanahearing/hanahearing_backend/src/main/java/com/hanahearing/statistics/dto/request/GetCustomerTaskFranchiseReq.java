package com.hanahearing.statistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 업무 현황 가맹점별 차트 조회 req")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetCustomerTaskFranchiseReq {

	@Schema(description = "기간 시작, 빈 문자열이거나 null이면 전체 조회")
	private String startDate;

	@Schema(description = "기간 종료, 빈 문자열이거나 null이면 전체 조회")
	private String endDate;

	@Schema(description = """
			정렬
			0:기본 정렬(정렬 해제 상태)
			1:예약-오름차순
			2:예약-내림차순
			3:판매-오름차순
			4:판매-내림차순
			5:수리-오름차순
			6:수리-내림차순
			7:체험-오름차순
			8:체험-내림차순
			""")
	@Min(value = 0, message = "올바르지 않은 정렬입니다.")
	@Max(value = 8, message = "올바르지 않은 정렬입니다.")
	private Long sort = 0L;
}