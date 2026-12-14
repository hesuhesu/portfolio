package com.hanahearing.domain.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.NoneDataException;

public enum SurveyQuestionType {

	OBJECTIVE("객관식"),
	MULTIPLE("체크박스"),
	DROPDOWN("드롭다운"),
	SHORT_TEXT("단답형"),
	LONG_TEXT("장문형");

	private final String label;

	SurveyQuestionType(String label) {
		this.label = label;
	}

	@JsonValue // 응답 시 label을 JSON으로 보냄
	public String getLabel() {
		return label;
	}

	@JsonCreator // → label 값을 기준으로 Enum을 찾음
	public static SurveyQuestionType fromLabel(String label) {
		for (SurveyQuestionType type : SurveyQuestionType.values()) {
			if (type.label.equals(label)) {
				return type;
			}
		}
		throw new NoneDataException("해당하는 설문 유형이 " + label);
	}
}
