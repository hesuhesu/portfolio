package com.hanahearing.newstatistics.dto.response;

import com.hanahearing.newstatistics.dto.model.GetNewStatisticsItem;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "신규 통계 정보 조회 Res")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GetNewStatisticsRes {

	@Schema(description = "목록")
	private List<GetNewStatisticsItem> list;

	@Schema(description = "데이터 갯수")
	private Long total;
}
