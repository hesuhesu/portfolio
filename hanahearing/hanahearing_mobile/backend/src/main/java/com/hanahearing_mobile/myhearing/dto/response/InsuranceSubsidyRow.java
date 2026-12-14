package com.hanahearing_mobile.myhearing.dto.response;

import lombok.Getter;
import lombok.Setter;

/** 급여 현황 요약 — 최신 insurance_document 1건 */
@Getter
@Setter
public class InsuranceSubsidyRow {

	private Long insuranceDocumentId;
	private Long delegateAmount;
	private String submitChecked1;
	private String submitChecked2;
	private String submitChecked3;
	private String submitChecked4;
}
