package com.hanahearing.schedule.mapper;

import com.hanahearing.schedule.dto.model.ScheduleCalendarEventData;
import com.hanahearing.schedule.dto.request.GetScheduleCalendarReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface ScheduleMapper {

	List<ScheduleCalendarEventData> getScheduleCalendar(GetScheduleCalendarReq req);
}
