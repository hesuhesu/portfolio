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
@Schema(description = "가맹점별 본사 영업이익 응답")
public class HqProfitResponse {

	@Schema(description = "가맹점별 영업이익 목록")
	private List<HqProfitItem> list;

	@Schema(description = "전체 가맹점 수", example = "27")
	private int totalCount;
}
