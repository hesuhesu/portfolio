package com.hanahearing.ema.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class EmaBranchRuleResponse {

	@Schema(description = "분기 규칙 ID")
	private Long emaQuestionBranchId;

	@Schema(description = "소속 질문 ID")
	private Long emaQuestionId;

	@Schema(description = "이동할 질문 ID (null이면 설문 종료)", nullable = true)
	private Long nextEmaQuestionId;

	@Schema(description = "이동할 질문 코드 (null이면 설문 종료)", nullable = true)
	private String nextQuestionCode;

	@Schema(description = "이동할 질문 내용 (툴팁 표시용)", nullable = true)
	private String nextQuestionText;

	@Schema(description = "기본 규칙 여부")
	private Boolean isDefault;

	@Schema(description = "조건 타입: ANY / ALL")
	private String conditionType;

	@Schema(description = "우선순위 (낮을수록 우선)")
	private Integer priority;

	@Schema(description = "조건 문항 ID 목록")
	private List<Long> conditionItemIds;

	@Schema(description = "조건 문항 상세 목록")
	private List<EmaBranchRuleConditionItemResponse> conditionItems;

	@Schema(description = "해당 질문에 기본 규칙이 이미 존재하는지 여부 (프론트 체크박스 disable용)")
	private Boolean hasExistingDefault;

	@Schema(description = "생성일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정일시")
	private LocalDateTime updatedAt;
}
