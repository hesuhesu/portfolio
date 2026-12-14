package com.hanahearing.statistics.dto.response;

import com.hanahearing.statistics.dto.model.CustomerRegisterStatItemData;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객 통계 등록 현황 차트 조회 res")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class GetCustomerRegisterStatRes {

	@Schema(description = "가맹점 별 등록 건수 목록")
	private List<CustomerRegisterStatItemData> dataList;
}
