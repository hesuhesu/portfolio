package com.hanahearing.ema.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class EmaBranchRuleCreateRequest {

	@Schema(description = "기본 규칙 여부", example = "false")
	private Boolean isDefault = false;

	@Schema(description = "소속 질문 ID (경로에서 설정)", hidden = true)
	private Long emaQuestionId;

	@Schema(description = "이동할 질문 ID (null이면 설문 종료)", example = "2", nullable = true)
	private Long nextEmaQuestionId;

	@Schema(description = "조건 타입: ANY(일부선택) / ALL(전부선택). 기본 규칙이면 무시", example = "ANY")
	private String conditionType;

	@Schema(description = "우선순위 (낮을수록 우선). 기본 규칙이면 무시", example = "1")
	private Integer priority;

	@Schema(description = "조건 문항 ID 목록. 기본 규칙이면 무시", example = "[1, 2]")
	private List<Long> conditionItemIds;

	@Schema(hidden = true)
	private Long emaQuestionBranchId;
}
