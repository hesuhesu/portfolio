package com.healingsam.angeljournal.common.utils;



public final class TradeCodes {
	private TradeCodes() {}

	// 출처 구분
	public static final String SOURCE_ORDER   = "1";
	public static final String SOURCE_INVOICE = "2";

	// 세금 유형
	public static final String TAX_TAXED = "1"; // 과세 10%
	public static final String TAX_ZERO  = "2"; // 영세 0%

	public static boolean isTaxed(String taxTypeCode) {
		return TAX_TAXED.equals(taxTypeCode);
	}
}
