package com.hanahearing.survey.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class QuestionAnswerGroup {


	@Schema(description = "설문 질문 id")
	private int surveyQuestionId;

	@Schema(description = "질문 text")
	private String questionText;

	@Schema(description = "질문 타입")
	private String questionType;

	@Schema(description = "답변 list")
	private List<AnswerDetail> answers;

}
