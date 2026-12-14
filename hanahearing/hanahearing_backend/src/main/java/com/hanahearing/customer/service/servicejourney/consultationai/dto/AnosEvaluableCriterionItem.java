package com.hanahearing.customer.service.servicejourney.consultationai.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** anos-consultation-evaluable-criteria.json 항목 1행 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnosEvaluableCriterionItem {

	/** 서비스 여정 step_no (엑셀 분류 step5 → 5) */
	private int stepNo;
	/** journey_checklist_item_template.item_label 과 동일 문자열 */
	private String itemLabel;
	/** LLM pass 판정 시 대조하는 인정 기준 문장 */
	private String acceptanceCriteria;
}
