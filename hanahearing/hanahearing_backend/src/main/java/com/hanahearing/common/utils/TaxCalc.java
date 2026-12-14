package com.hanahearing.common.utils;

public final class TaxCalc {

	private TaxCalc() {
	}

	public static long supplyOf(long amount, String taxTypeCode) {
		return !TradeCodes.isTaxed(taxTypeCode) ? amount : amount * 10 / 11;
	}

}
