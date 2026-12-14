package com.hanahearing.customer.dto.servicejourney;

import java.time.LocalDateTime;
import lombok.Data;

/** 상담 저장 1회 LLM 평가의 체크리스트 항목 1행 */
@Data
public class ConsultationJourneyAiEvaluationDto {

	private Long evaluationId;
	private Long consultationId;
	private Long templateItemId;
	private Integer stepNo;
	private String itemLabel;
	/** DB 컬럼 is_passed — 최신 판정이 false 일 때만 GET 툴팁을 연다 */
	private Boolean isPassed;
	private String reason;
	/** 같은 상담 저장에서 나온 행은 동일한 판정시각을 공유한다 */
	private LocalDateTime judgedAt;
}
