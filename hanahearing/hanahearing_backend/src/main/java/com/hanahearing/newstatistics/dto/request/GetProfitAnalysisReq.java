package com.hanahearing.newstatistics.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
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
@Schema(description = "손익분석 차트 조회 요청")
public class GetProfitAnalysisReq {

	@NotNull(message = "구분을 선택해주세요.")
	@Pattern(regexp = "a|b|c", message = "올바른 구분값이 아닙니다.")
	@Schema(description = "구분 (a=본부, b=직영사업부, c=본사)",
			example = "a",
			requiredMode = Schema.RequiredMode.REQUIRED)
	private String division;

	@NotNull(message = "기간 타입을 선택해주세요.")
	@Pattern(regexp = "monthly|weekly", message = "올바른 기간 타입이 아닙니다.")
	@Schema(description = "기간 타입 (monthly=월간, weekly=주간)",
			example = "monthly",
			requiredMode = Schema.RequiredMode.REQUIRED)
	private String periodType;

	@NotBlank(message = "시작 연월을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])$",
			message = "yyyy-MM 형식으로 입력해주세요.")
	@Schema(description = "시작 연월 (yyyy-MM)", example = "2026-01",
			requiredMode = Schema.RequiredMode.REQUIRED)
	private String startAt;

	@NotBlank(message = "종료 연월을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])$",
			message = "yyyy-MM 형식으로 입력해주세요.")
	@Schema(description = "종료 연월 (yyyy-MM)", example = "2026-03",
			requiredMode = Schema.RequiredMode.REQUIRED)
	private String endAt;
}
