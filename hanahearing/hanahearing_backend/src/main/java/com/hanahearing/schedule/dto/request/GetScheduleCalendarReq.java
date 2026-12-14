package com.hanahearing.schedule.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "일정 좌측 캘린더 조회 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetScheduleCalendarReq {

	@Schema(description = "가맹점 id, 0이나 null일 경우 전체조회")
	private Long franchiseId;

	@Schema(description = "사용자 id 목록, null이나 빈 리스트일 경우 전체조회")
	private List<Long> userId;

	@Schema(description = "시작 기간")
	@NotNull(message = "시작 기간이 없습니다.")
	@NotEmpty(message = "시작 기간이 없습니다.")
	private String startDate;

	@Schema(description = "종료 기간")
	@NotNull(message = "종료 기간이 없습니다.")
	@NotEmpty(message = "종료 기간이 없습니다.")
	private String endDate;
}
