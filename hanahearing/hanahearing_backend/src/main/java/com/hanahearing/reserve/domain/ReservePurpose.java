package com.hanahearing.reserve.domain;

import java.util.Arrays;
import java.util.Optional;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/** 예약 목적 코드·표시명 정본 (DB reserve.purpose 1~11 레거시 공존, AI·여정 rule_param_int 동기) */
@Getter
@RequiredArgsConstructor
public enum ReservePurpose {

	/** 구 DB code 1(일반) — 신버전 표시명 일반-일반 (SMS·스텝1은 신규상담(2)과 동일 분기) */
	LEGACY_GENERAL(1, "일반-일반", Group.GENERAL, "일반"),
	GENERAL_NEW_CONSULT(2, "일반-신규상담", Group.GENERAL, "신규"),
	GENERAL_WEARING(3, "일반-착용", Group.GENERAL, "착용"),
	GENERAL_WEARING_FIT(4, "일반-착용검사", Group.GENERAL, "착용검사"),
	REPAIR(5, "수리", Group.TOP_LEVEL, "수리"),
	VISIT(6, "출장", Group.TOP_LEVEL, "출장"),
	GENERAL_PURCHASE(7, "일반-구매", Group.GENERAL, "구매"),
	GENERAL_RECORD_CONSULT(8, "일반-기록상담", Group.GENERAL, "기록상담"),
	GENERAL_REAL_EAR(9, "일반-실이측정", Group.GENERAL, "실이측정"),
	GENERAL_LONG_TERM_CARE(10, "일반-정기관리", Group.GENERAL, "정기관리"),
	SOUND_ADJUSTMENT(11, "소리조절", Group.TOP_LEVEL, "소리조절");

	public enum Group {
		GENERAL,
		TOP_LEVEL
	}

	private final int code;
	private final String label;
	private final Group group;
	/** SMS 본문용 짧은 표기 */
	private final String smsLabel;

	public static final int MIN_INSERT_CODE = 1;
	public static final int MAX_CODE = 11;

	public static Optional<ReservePurpose> fromCode(int code) {
		return Arrays.stream(values()).filter(p -> p.code == code).findFirst();
	}

	public static Optional<ReservePurpose> fromCode(Long code) {
		if (code == null) {
			return Optional.empty();
		}
		return fromCode(code.intValue());
	}

	public static String labelOf(Long code) {
		return fromCode(code).map(ReservePurpose::getLabel).orElse("");
	}

	public static String smsLabelOf(Long code) {
		return fromCode(code).map(ReservePurpose::getSmsLabel).orElse("");
	}

	public static boolean isValidCode(int code) {
		return fromCode(code).isPresent();
	}

	/** 신규 등록·수정 시 허용 코드(1~11) */
	public static boolean isValidCodeForInsert(int code) {
		return code >= MIN_INSERT_CODE && code <= MAX_CODE;
	}

	public static boolean isValidCodeForInsert(Long code) {
		return code != null && isValidCodeForInsert(code.intValue());
	}

	/** 신규상담 예약 문자·스텝1 SMS — 구 일반(1)·신규상담(2) */
	public static boolean isNewConsultPurpose(Long purpose) {
		if (purpose == null) {
			return false;
		}
		int c = purpose.intValue();
		return c == LEGACY_GENERAL.code || c == GENERAL_NEW_CONSULT.code;
	}

	/** 착용 예약 D2 문자 대상 */
	public static boolean isWearingPurpose(Long purpose) {
		return purpose != null && purpose.intValue() == GENERAL_WEARING.code;
	}
}
