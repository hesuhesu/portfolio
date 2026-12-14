package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

/** 급여 현황 페이지 — insurance_document + 서류 보유 여부 */
@Getter
@Setter
public class InsuranceClaimDetailRow {

	private Long insuranceDocumentId;
	private Long saleId;
	private LocalDate saleDate;
	private String franchiseName;
	private String productName;
	private String manufacturerName;

	private String prescription;
	private String inspection;
	private String chargeDt;
	private String hasIdCard;
	private String finished;
	private String delegateChecked;
	private Long delegateAmount;

	private LocalDate submitDt1;
	private String submitChecked1;
	private LocalDate submitDt2;
	private String submitChecked2;
	private LocalDate submitDt3;
	private String submitChecked3;
	private LocalDate submitDt4;
	private String submitChecked4;

	private boolean hasPrescriptionFile;
	private boolean hasHearingTestFile;
	private boolean hasStandardContractFile;
	private boolean hasPaymentClaimFile;
	private boolean hasInspectionConfirmationFile;
	private boolean hasIdentificationFile;
	private boolean hasSuitableManagementClaimFile;
}
