package com.hanahearing.survey.dto;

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
public class SurveyListRes {

	@Schema(description = "설문 목록", example = "[]")
	private List<SurveyInfoRes> list;

	@Schema(description = "전체 데이터 수", example = "150")
	private int totalCount;

	@Schema(description = "전체 페이지 수", example = "8")
	private int totalPages;

	@Schema(description = "현재 페이지 번호 (1부터 시작)", example = "1")
	private int pageNo;

	@Schema(description = "페이지 크기", example = "10")
	private int limit;

}
