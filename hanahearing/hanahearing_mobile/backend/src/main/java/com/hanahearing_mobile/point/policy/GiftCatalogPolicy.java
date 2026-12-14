/** 기프트 카탈로그 코드·환전 정책 — UI·API 공통 */
package com.hanahearing_mobile.point.policy;

public final class GiftCatalogPolicy {

	public static final String POINT_CASH = "POINT_CASH";
	public static final String REPAIR_COUPON = "REPAIR_COUPON";
	public static final String UPGRADE_COUPON = "UPGRADE_COUPON";

	/** 현금 환전 최소 포인트 (1P = 1원) */
	public static final long CASH_EXCHANGE_MIN_POINTS = 500L;

	/** mo_point_history.detail — 계좌 정보는 mo_point_cash_exchange에만 저장 */
	public static final String CASH_EXCHANGE_HISTORY_DETAIL = "CASH_EXCHANGE";

	public static final String CASH_EXCHANGE_STATUS_REQUESTED = "REQUESTED";

	private GiftCatalogPolicy() {
	}

	public static boolean isCashExchangeCatalog(String giftCode) {
		return POINT_CASH.equals(giftCode);
	}
}
