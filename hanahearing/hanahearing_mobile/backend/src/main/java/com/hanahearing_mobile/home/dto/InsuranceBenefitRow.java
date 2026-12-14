package com.hanahearing_mobile.home.dto;

import lombok.Data;

/** 급여 청구 내구연한·재신청 계산용 insurance_document row */
@Data
public class InsuranceBenefitRow {

	/** 지급청구서 계약일(form11_date) — 급여 재신청 기준 */
	private String form11Date;
	/** 표준계약서 계약일(contract_dt) — 내구연한 기준 */
	private String standardContractDt;
	private String productName;
}
