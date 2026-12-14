package com.hanahearing.survey;


import lombok.Data;

@Data
public class SurveyAnswerRaw {

	private int surveyQuestionId;
	private String questionText;
	private String questionType;

	private Integer surveyOptionId;
	private String answerText;
	private Integer userId;
	private String createdAt;

	/** 집계 표시용: 답변자 이름 (user 조인) */
	private String userName;
	/** 집계 표시용: user_franchise·franchise 중 franchise_id 최소 1건의 센터명 */
	private String centerName;

}
