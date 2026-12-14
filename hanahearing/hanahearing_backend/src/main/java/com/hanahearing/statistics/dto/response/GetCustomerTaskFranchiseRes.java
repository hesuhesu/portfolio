package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.CustomerTaskFranchiseItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 업무 현황 가맹점별 차트 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetCustomerTaskFranchiseRes {

	@Schema(description = "가맹점별 업무 건수 목록")
	private List<CustomerTaskFranchiseItemData> dataList;
}
