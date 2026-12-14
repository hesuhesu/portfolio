package com.hanahearing.mainpage.dto.response;

import com.hanahearing.mainpage.dto.model.MainpageReserveMap;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "메인페이지 캘린더 조회 res")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetMainpageCalendarRes {

	@Schema(description = "메인페이지 캘린더 이벤트 목록")
	private List<MainpageReserveMap> reserveList;
}
