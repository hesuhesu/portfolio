package com.hanahearing.domain;


import com.hanahearing.domain.enums.SurveyQuestionType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class SurveyQuestion {

	@Schema(description = "질문 ID")
	private int surveyQuestionId;

	@Schema(description = "설문 ID")
	private int surveyId;

	@Schema(description = "질문 내용")
	private String questionText;

	@Schema(description = "질문 유형 (객관식, 체크박스, 드롭다운, 단답형, 장문형)")
	private SurveyQuestionType questionType;

	@Schema(description = "질문 순서")
	private int questionOrder;

	@Schema(description = "선택지 목록 (객관식/체크박스/드롭다운)")
	private List<SurveyOption> optionList;

}
