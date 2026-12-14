package com.hanahearing_mobile.point.policy;

/** 누적 회차 마일스톤 보너스 정책 — UI·summary API·적립 이벤트 공통 */
public final class PointMilestonePolicy {

	/** mo_point_history.detail 구분 — 누적 회차 마일스톤 보너스 */
	public static final String DETAIL_MILESTONE_BONUS_100 = "MILESTONE_BONUS_100";
	public static final int MILESTONE_ROUND_100 = 100;

	public static final String DETAIL_MILESTONE_BONUS_200 = "MILESTONE_BONUS_200";
	public static final int MILESTONE_ROUND_200 = 200;


	/** 멱등 키 — detail 보조 필드 (targetRounds=N) */
	public static String milestoneDetail(int targetRounds) {
		return "targetRounds=" + targetRounds;
	}

	/** 기프트 쿠폰 기본 유효기간(일) */
	public static final int GIFT_COUPON_VALID_DAYS = 90;

	private PointMilestonePolicy() {
	}
}
