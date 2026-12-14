package com.hanahearing.consultation.service;

import com.hanahearing.common.utils.FranchiseCodeUtils;
import com.hanahearing.common.valid.UserFranchiseAccess;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;

/** 상담 보고서 Slack 전송 시 가맹점(H/HH 직영) 검증 — 테스트·서비스 공용 */
public final class ConsultationSlackFranchiseGuard {

	/** 0~N 스윕 테스트·로그용 판정 결과 */
	public enum Outcome {
		PASS,
		/** franchiseId null, ≤0, 9999 */
		INVALID_REQUEST,
		/** 담당 가맹·본부(9999) 매핑 없음 */
		UNAUTHORIZED_ACCESS,
		/** DB 없음 또는 franchise_code가 H/HH 아님 */
		NOT_DIRECT_OWNED
	}

	private ConsultationSlackFranchiseGuard() {
	}

	public static Outcome evaluate(Integer franchiseId, User user, Franchise franchise) {
		if (franchiseId == null || franchiseId <= 0 || franchiseId == UserFranchiseAccess.HQ_FRANCHISE_ID) {
			return Outcome.INVALID_REQUEST;
		}
		if (!UserFranchiseAccess.canAccessFranchise(user, franchiseId)) {
			return Outcome.UNAUTHORIZED_ACCESS;
		}
		if (franchise == null
				|| !FranchiseCodeUtils.isDirectOwnedCenter(franchise.getFranchiseCode())) {
			return Outcome.NOT_DIRECT_OWNED;
		}
		return Outcome.PASS;
	}

	public static void assertAllowed(Integer franchiseId, User user, Franchise franchise) {
		switch (evaluate(franchiseId, user, franchise)) {
			case PASS -> {
				return;
			}
			case INVALID_REQUEST -> throw new CommonException(
					ExceptionCode.INVALID_REQUEST, "가맹점을 선택해 주세요.");
			case UNAUTHORIZED_ACCESS -> throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
			case NOT_DIRECT_OWNED -> throw new CommonException(
					ExceptionCode.INVALID_AUTHORIZATION, "직영점 계정만 사용 가능합니다.");
			default -> throw new CommonException(ExceptionCode.UNKNOWN_ERROR);
		}
	}
}
