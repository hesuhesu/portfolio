package com.hanahearing.common.utils;

/** 가맹점 코드(H/HH 직영 등) 판별 및 계약서 Jasper 템플릿 경로 */
public final class FranchiseCodeUtils {

	public static final String HEARING_AID_CONTRACT_REPORT =
			"reports/sale_hearing_aid_contract.jrxml";
	public static final String HEARING_AID_CONTRACT_DIRECT_REPORT =
			"reports/sale_hearing_aid_contract2.jrxml";

	private FranchiseCodeUtils() {
	}

	/** 직영·본사 계열 센터(H, HH) 여부 */
	public static boolean isDirectOwnedCenter(String franchiseCode) {
		if (franchiseCode == null) {
			return false;
		}
		return "H".equalsIgnoreCase(franchiseCode) || "HH".equalsIgnoreCase(franchiseCode);
	}

	/** franchise_code에 따른 보청기 구매 계약서 jrxml 경로 */
	public static String resolveHearingAidContractReportPath(String franchiseCode) {
		return isDirectOwnedCenter(franchiseCode)
				? HEARING_AID_CONTRACT_DIRECT_REPORT
				: HEARING_AID_CONTRACT_REPORT;
	}

}
