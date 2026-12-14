package com.hanahearing.board.enums;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

/** 공지 대상 가맹구분(브랜드). franchise.franchise_brand 와 매칭. */
@Getter
@RequiredArgsConstructor
@Schema(description = "공지 대상 가맹구분: HANA=하나히어링, CARE=케어히어링, ALL=전체")
public enum NoticeTargetBrand {
	HANA("하나히어링"),
	CARE("케어히어링"),
	ALL("전체");

	private final String description;

	/** franchise.franchise_brand 문자열 → 대상 브랜드(CARE 외는 HANA) */
	public static NoticeTargetBrand fromFranchiseBrand(String franchiseBrand) {
		if (franchiseBrand != null && "CARE".equalsIgnoreCase(franchiseBrand.trim())) {
			return CARE;
		}
		return HANA;
	}

	/** DB/알림 필터용 코드. null 이면 ALL */
	public static String toCode(NoticeTargetBrand targetBrand) {
		return targetBrand != null ? targetBrand.name() : ALL.name();
	}

	/** 이 브랜드의 코드 문자열 */
	public String code() {
		return name();
	}
}
