package com.hanahearing.ema.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmaQuestionItemListResponse {

	@Schema(description = "문항 목록")
	private List<EmaQuestionItemResponse> list;

	@Schema(description = "전체 데이터 수", example = "5")
	private int totalCount;

	@Schema(description = "현재 페이지 번호", example = "1")
	private int pageNo;

	@Schema(description = "페이지 크기", example = "10")
	private int limit;
}
