package com.hanahearing.customer.dto.kaphab.benefitprofile;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** K-APHAB 24문항 부록(k_aphab_appendix1_page1·page2) DB 행 */
@Data
@Builder(toBuilder = true)
@NoArgsConstructor
@AllArgsConstructor
public class CustomerKAphabBenefitProfileDto {

	private Long customerId;
	private String recordDate;
	private String q1Wo;
	private String q1W;
	private String q2Wo;
	private String q2W;
	private String q3Wo;
	private String q3W;
	private String q4Wo;
	private String q4W;
	private String q5Wo;
	private String q5W;
	private String q6Wo;
	private String q6W;
	private String q7Wo;
	private String q7W;
	private String q8Wo;
	private String q8W;
	private String q9Wo;
	private String q9W;
	private String q10Wo;
	private String q10W;
	private String q11Wo;
	private String q11W;
	private String q12Wo;
	private String q12W;
	private String q13Wo;
	private String q13W;
	private String q14Wo;
	private String q14W;
	private String q15Wo;
	private String q15W;
	private String q16Wo;
	private String q16W;
	private String q17Wo;
	private String q17W;
	private String q18Wo;
	private String q18W;
	private String q19Wo;
	private String q19W;
	private String q20Wo;
	private String q20W;
	private String q21Wo;
	private String q21W;
	private String q22Wo;
	private String q22W;
	private String q23Wo;
	private String q23W;
	private String q24Wo;
	private String q24W;
	/** 초기상담 문진 JSON(early_consult_questionnaire.jrxml 파라미터) */
	private String earlyConsultJson;
	/** 초기상담 필수항목 충족 여부 — reconcile 스텝2 */
	private Boolean earlyConsultComplete;
	private String pdfFileKey;
	private LocalDateTime pdfGeneratedAt;
}
