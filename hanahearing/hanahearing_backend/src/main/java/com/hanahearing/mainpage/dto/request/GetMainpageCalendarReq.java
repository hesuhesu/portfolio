package com.hanahearing.mainpage.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "메인페이지 캘린더 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetMainpageCalendarReq {

	@Schema(description = "가맹점 id, 0이나 null일 경우 전체조회")
	private Long franchiseId;

	@Schema(description = "시작 기간")
	@NotNull(message = "시작 기간이 없습니다.")
	@NotEmpty(message = "시작 기간이 없습니다.")
	private String startDate;

	@Schema(description = "종료 기간")
	@NotNull(message = "종료 기간이 없습니다.")
	@NotEmpty(message = "종료 기간이 없습니다.")
	private String endDate;
}
