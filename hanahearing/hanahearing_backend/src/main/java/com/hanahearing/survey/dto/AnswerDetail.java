package com.hanahearing.survey.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class AnswerDetail {


	@Schema(description = "유저 id")
	private Integer userId;

	@Schema(description = "답변 옵션 id")
	private Integer surveyOptionId;

	@Schema(description = "설문 답변")
	private String answerText;

	@Schema(description = "답변 등록일")
	private String createdAt;

	@Schema(description = "답변자 이름 (주관식 결과 표기용)")
	private String userName;

	@Schema(description = "표시용 센터명 (다중 가맹 시 franchise_id 최소 1건)")
	private String centerName;

}
