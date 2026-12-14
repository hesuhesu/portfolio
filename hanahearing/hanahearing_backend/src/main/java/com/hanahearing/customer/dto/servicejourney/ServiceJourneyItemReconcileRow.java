package com.hanahearing.customer.dto.servicejourney;

import lombok.Data;

/** reconcile 시 템플릿 규칙(rule_type·rule_param_int)·스텝 번호까지 포함한 체크리스트 행 */
@Data
public class ServiceJourneyItemReconcileRow {

	private Long journeyStepItemId;
	private Long journeyStepId;
	private Integer stepNo;
	private Long templateItemId;
	/** journey_checklist_item_template.item_label — consultation-ai 매칭용 */
	private String itemLabel;
	/** AUTO 규칙 식별자 — journey_checklist_item_template.rule_type */
	private String ruleType;
	/** 타입별 정수 인자(FILE_MIN_COUNT=min, MONTHS_FROM_SALE=months, WRS/SRS threshold 등) */
	private Integer ruleParamInt;
	private Boolean isChecked;
	private String checkedBy;
}
