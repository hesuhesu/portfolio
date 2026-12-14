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
@Schema(description = "가맹점별 본사 납품 모니터링 응답")
public class HqMonitoringResponse {

	@Schema(description = "가맹점별 모니터링 목록")
	private List<HqMonitoringItem> list;

	@Schema(description = "전체 가맹점 수", example = "27")
	private int totalCount;
}
