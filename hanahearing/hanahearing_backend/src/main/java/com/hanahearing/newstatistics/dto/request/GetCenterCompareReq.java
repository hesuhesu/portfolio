package com.hanahearing.newstatistics.dto.request;

import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@EqualsAndHashCode(callSuper = true)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "센터별 비용 구조 비교 차트 요청")
public class GetCenterCompareReq extends PaginationReq {

	@Schema(description = "기간 시작(yyyy-MM)", example = "2026-01", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "시작일을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])$", message = "기간 시작 형식이 올바르지 않습니다. (yyyy-MM)")
	private String startAt;

	@Schema(description = "기간 종료(yyyy-MM)", example = "2026-12", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotNull(message = "종료일을 입력해주세요.")
	@Pattern(regexp = "^\\d{4}-(0[1-9]|1[0-2])$", message = "기간 종료 형식이 올바르지 않습니다. (yyyy-MM)")
	private String endAt;
}
