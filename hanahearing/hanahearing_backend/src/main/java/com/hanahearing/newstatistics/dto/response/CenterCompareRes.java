package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "센터별 비용 구조 비교 차트 응답")
public class CenterCompareRes {

	@Schema(description = "센터 목록")
	private List<CenterCompareItem> list;

	@Schema(description = "전체 센터 수", example = "27")
	private int total;
}
