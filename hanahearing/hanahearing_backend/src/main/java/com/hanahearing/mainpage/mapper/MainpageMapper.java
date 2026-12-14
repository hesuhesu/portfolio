package com.hanahearing.mainpage.mapper;

import com.hanahearing.mainpage.dto.model.MainpageReserveData;
import com.hanahearing.mainpage.dto.request.GetMainpageCalendarReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MainpageMapper {

	List<MainpageReserveData> getMainCalendar(GetMainpageCalendarReq req);
}
