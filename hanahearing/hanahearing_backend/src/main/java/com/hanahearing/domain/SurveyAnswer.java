package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class SurveyAnswer {

	@Schema(description = "응답 ID")
	private int surveyAnswerId;

	@Schema(description = "설문 ID")
	private int surveyId;

	@Schema(description = "질문 ID")
	private int surveyQuestionId;

	@Schema(description = "선택한 옵션 ID (객관식 등)")
	private Integer surveyOptionId;

	@Schema(description = "사용자가 입력한 답변 내용 (단답형, 장문형)")
	private String answerText;

	@Schema(description = "사용자 ID (익명일 수 있음)")
	private Integer userId;

	@Schema(description = "응답 일시")
	private String createdAt;

}
