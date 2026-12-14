package com.hanahearing.customer.dto.servicejourney;

import java.time.LocalDateTime;
import lombok.Data;

/** 스텝 체크리스트 항목 상태 */
@Data
public class ServiceJourneyItemDto {

	private Long journeyStepItemId;
	private Long journeyStepId;
	/** 소속 스텝 번호. GET AI 실패 사유는 (stepNo, itemLabel) 정확 일치로 붙인다 */
	private Integer stepNo;
	private Long templateItemId;
	private String itemLabel;
	private Boolean requiredYn;
	private Boolean allowManualYn;
	private Integer points;
	private String ruleType;
	private Boolean isChecked;
	private String checkedBy;
	private LocalDateTime checkedAt;
	/** 고객 최신 AI 판정에서 이 (stepNo, itemLabel) 이 실패(is_passed=false)일 때만 미체크 사유 */
	private String latestAiFailReason;
	/** 고객 최신 AI 판정의 시각. 해당 (stepNo, itemLabel) 이 실패일 때만 채움 */
	private LocalDateTime latestAiFailJudgedAt;
}
