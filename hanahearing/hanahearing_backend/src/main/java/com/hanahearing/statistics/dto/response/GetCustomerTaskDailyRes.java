package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.CustomerTaskDailyItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 업무 현황 일별 차트 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetCustomerTaskDailyRes {

	@Schema(description = "일별 업무 건수 목록")
	private List<CustomerTaskDailyItemData> dataList;
}
