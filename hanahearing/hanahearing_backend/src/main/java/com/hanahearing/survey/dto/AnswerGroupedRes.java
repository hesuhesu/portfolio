package com.hanahearing.survey.dto;


import com.fasterxml.jackson.annotation.JsonInclude;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class AnswerGroupedRes {


	@Schema(description = "설문 질문 id")
	private Integer surveyQuestionId;

	@Schema(description = "객관식/체크박스용 답변 list")
	private List<Integer> optionIds;

	@Schema(description = "주관식 답변")
	private String answerText;
}
