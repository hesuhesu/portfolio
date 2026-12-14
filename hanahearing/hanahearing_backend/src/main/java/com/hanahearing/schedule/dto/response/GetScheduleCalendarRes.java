package com.hanahearing.schedule.dto.response;

import com.hanahearing.schedule.dto.model.ScheduleCalendarEventData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "일정 좌측 캘린더 조회 res")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetScheduleCalendarRes {

	@Schema(description = "일정 좌측 캘린더 이벤트 목록")
	private List<ScheduleCalendarEventData> eventList;
}
