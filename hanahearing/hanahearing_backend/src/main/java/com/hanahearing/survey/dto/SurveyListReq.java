package com.hanahearing.survey.dto;


import com.hanahearing.common.PaginationReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class SurveyListReq extends PaginationReq {

	@Schema(description = "검색어", example = "")
	private String keyword;

	@Schema(description = "시작일 (yyyy-MM-dd)", example = "2025-01-01")
	private String fromDate;

	@Schema(description = "종료일 (yyyy-MM-dd)", example = "2025-12-31")
	private String toDate;

	@Schema(description = "유저 id", example = "1")
	private int userId;

	@Schema(description = "진행중 필터 (true면 진행중인 설문만)", example = "true")
	private Boolean inProgressFlag;

	// 상속받은 필드:
	// - pageNo: 페이지 번호 (1부터 시작), 기본값 1
	// - limit: 페이지 크기, 기본값 10

}
