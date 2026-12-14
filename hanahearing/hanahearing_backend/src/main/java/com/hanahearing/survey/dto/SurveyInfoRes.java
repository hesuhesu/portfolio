package com.hanahearing.survey.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class SurveyInfoRes {


	@Schema(description = "설문 ID")
	private int surveyId;
	@Schema(description = "설문 제목")
	private String title;
	@Schema(description = "설문 상태/ 0.대기중, 1.진행중, 2.완료")
	private int status;
	@Schema(description = "설문 상태명")
	private String statusName;
	@Schema(description = "설문 기간")
	private String surveyPeriod;

	@Schema(description = "생성일")
	private String createdDate;

	@Schema(description = "참여 여부")
	private String answeredYn;

	@Schema(description = "조회한 가맹점 수")
	private Integer viewedCount;

	@Schema(description = "미조회 가맹점 수")
	private Integer notViewedCount;

}
