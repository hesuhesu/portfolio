package com.hanahearing.customer.service.servicejourney.domain;

import org.springframework.stereotype.Component;

/** 서비스여정 스텝 번호/앵커 요구 정책을 한곳에서 관리 */
@Component
public class ServiceJourneyStepPolicy {

	/** 청음 스텝 번호 (context_type 은 전 스텝 COMMON — V202610301200) */
	private static final int STEP_NO_LISTENING = 6;
	private static final int STEP_NO_PURCHASE_SALE = 7;
	private static final int TOTAL_JOURNEY_STEPS = 12;

	public int totalJourneySteps() {
		return TOTAL_JOURNEY_STEPS;
	}

	/** 청음(스텝6) 번호 — context/이력 복원용 */
	public int listeningStepNo() {
		return STEP_NO_LISTENING;
	}

	/**
	 * 청음(스텝6) 번호. 호출부는 {@link #listeningStepNo()} 권장.
	 * (구명칭: 과거 스텝6부터 체험 앵커 필수이던 시기의 잔존)
	 */
	public int experienceAnchorRequiredFromStep() {
		return STEP_NO_LISTENING;
	}

	public int purchaseSaleStepNo() {
		return STEP_NO_PURCHASE_SALE;
	}

	public boolean isValidStepNo(int stepNo) {
		return stepNo >= 1 && stepNo <= TOTAL_JOURNEY_STEPS;
	}

	/** @deprecated 전 스텝 COMMON — 호출부 호환용. 항상 true에 가깝게 쓰지 말고 resolveContextType 사용 */
	public boolean isCommonStep(int stepNo) {
		return true;
	}

	/**
	 * 체크리스트·reconcile을 앵커 미충족으로 막지 않는다.
	 * (구정책: 스텝7 체험|판매, 스텝8+ 체험 필수 — 해제. 대표설정 진행 복원도 폐기)
	 */
	public boolean isStepAllowedByAnchors(int stepNo, Long experienceId, Long saleId) {
		return true;
	}

	/** 앵커 미선택으로 reconcile을 건너뛰지 않음 */
	public boolean shouldSkipReconcileByAnchors(int stepNo, Long experienceId, Long saleId) {
		return false;
	}
}
