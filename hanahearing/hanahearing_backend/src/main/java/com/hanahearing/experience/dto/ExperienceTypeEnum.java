package com.hanahearing.experience.dto;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/** 체험 구분 코드와 화면 표시명. DB experience_type 값 */
@Getter
@RequiredArgsConstructor
public enum ExperienceTypeEnum {

	EXP("EXP", "체험착용", false),
	RENT("RENT", "대여", false),
	ONSITE("ONSITE", "현장청음", true);

	private final String code;
	private final String label;
	/** 결제·재고·동의서 없이 카드만 등록하는 구분 */
	private final boolean cardOnly;

	/** 알 수 없는 코드·null은 빈 문자열 */
	public static String labelOf(String code) {
		ExperienceTypeEnum type = fromCode(code);
		return type == null ? "" : type.label;
	}

	/** 현장청음 */
	public static boolean isCardOnly(String code) {
		ExperienceTypeEnum type = fromCode(code);
		return type != null && type.cardOnly;
	}

	public static ExperienceTypeEnum fromCode(String code) {
		if (code == null) {
			return null;
		}
		for (ExperienceTypeEnum type : values()) {
			if (type.code.equals(code)) {
				return type;
			}
		}
		return null;
	}
}
