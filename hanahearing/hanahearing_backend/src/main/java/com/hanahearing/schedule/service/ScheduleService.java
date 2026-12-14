package com.hanahearing.schedule.service;

import com.hanahearing.schedule.dto.request.GetScheduleCalendarReq;
import com.hanahearing.schedule.dto.response.GetScheduleCalendarRes;
import com.hanahearing.schedule.mapper.ScheduleMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ScheduleService {

	private final ScheduleMapper scheduleMapper;

	public GetScheduleCalendarRes getScheduleCalendar(GetScheduleCalendarReq req) {
		return GetScheduleCalendarRes.builder()
				.eventList(scheduleMapper.getScheduleCalendar(req))
				.build();
	}
}
