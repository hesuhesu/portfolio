package com.hanahearing.survey.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class SurveyAnswerAggregationRes {


	@Schema(description = "설문 id")
	private int surveyId;
	@Schema(description = "설문 제목")
	private String title;

	@Schema(description = "질답 List")
	private List<QuestionAnswerGroup> questionList;

	@Schema(description = "참여한 가맹점 목록 (HQ only)")
	private List<SurveyFranchiseParticipationData> participatedFranchises;

	@Schema(description = "미참여 가맹점 목록 (HQ only)")
	private List<SurveyFranchiseParticipationData> unparticipatedFranchises;

	@Schema(description = "총 가맹점 수", example = "50")
	private Integer totalFranchiseCount;

	@Schema(description = "참여 가맹점 수", example = "35")
	private Integer participatedFranchiseCount;

}
