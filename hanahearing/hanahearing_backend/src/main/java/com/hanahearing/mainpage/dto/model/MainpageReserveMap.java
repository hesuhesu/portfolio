package com.hanahearing.mainpage.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "메인페이지 캘린더 예약 map")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MainpageReserveMap {

	@Schema(description = "예약 일시")
	private LocalDate date;

	@Schema(description = "예약 데이터")
	private List<MainpageReserveData> reserveDataList;
}
