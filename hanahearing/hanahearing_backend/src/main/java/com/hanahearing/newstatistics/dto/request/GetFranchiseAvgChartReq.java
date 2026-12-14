package com.hanahearing.newstatistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "점포별 평균 매출/순이익 차트 기간 검색 요청")
public class GetFranchiseAvgChartReq {

	@Schema(description = "기간 시작(yyyy-MM-dd)", example = "2026-01-01", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "시작일을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$", message = "기간 시작 형식이 올바르지 않습니다. (yyyy-MM-dd)")
	private String startDate;

	@Schema(description = "기간 종료(yyyy-MM-dd)", example = "2026-12-31", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "종료일을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$", message = "기간 종료 형식이 올바르지 않습니다. (yyyy-MM-dd)")
	private String endDate;
}
