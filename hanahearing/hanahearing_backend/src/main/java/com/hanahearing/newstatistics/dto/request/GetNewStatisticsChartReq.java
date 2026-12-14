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
@Schema(description = "신규 통계 차트 기간 검색 요청")
public class GetNewStatisticsChartReq {

	@Schema(description = "기간 시작(yyyy-MM)", example = "2026-01", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "시작일을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])$", message = "기간 시작 형식이 올바르지 않습니다. (yyyy-MM)")
	private String startAt;

	@Schema(description = "기간 종료(yyyy-MM)", example = "2026-12", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "종료일을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])$", message = "기간 종료 형식이 올바르지 않습니다. (yyyy-MM)")
	private String endAt;

	@Schema(description = "영업이익 정렬 조건 (Aa~Hd). A=기여도, B=가맹점명, C=납품액, D=매입액, E=물류마진, F=마진율, G=로열티, H=영업이익 / a=오름차순, d=내림차순",
			example = "Aa")
	private String profitSort;

	@Schema(description = "납품 모니터링 정렬 조건 (Aa~Hd). A=순위, B=가맹점명, C=고객판매매출, D=납품액, E=매입률, F=ASP, G=납품비율, H=상태 / a=오름차순, d=내림차순",
			example = "Aa")
	private String monitoringSort;
}
