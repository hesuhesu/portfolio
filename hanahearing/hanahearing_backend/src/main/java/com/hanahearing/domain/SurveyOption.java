package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class SurveyOption {

	@Schema(description = "옵션 ID")
	private int surveyOptionId;

	@Schema(description = "질문 ID")
	private int surveyQuestionId;

	@Schema(description = "옵션 내용")
	private String optionText;

	@Schema(description = "옵션 순서")
	private int optionOrder;

}
