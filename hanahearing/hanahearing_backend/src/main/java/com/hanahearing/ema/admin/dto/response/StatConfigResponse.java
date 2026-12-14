package com.hanahearing.ema.admin.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StatConfigResponse {

	@Schema(description = "통계 설정 ID", example = "1")
	private Long statConfigId;

	@Schema(description = "통계 항목명", example = "환경별 만족도")
	private String statName;

	@Schema(description = "통계 타입 (AVG/COUNT)", example = "AVG")
	private String statType;

	@Schema(description = "기준 질문 ID", example = "2")
	private Long groupQuestionId;

	@Schema(description = "기준 질문 코드", example = "Q2")
	private String groupQuestionCode;

	@Schema(description = "기준 질문 내용", example = "어떤 장소에 계셨나요?")
	private String groupQuestionText;

	@Schema(description = "척도 질문 ID (COUNT 타입이면 null)", example = "7")
	private Long targetQuestionId;

	@Schema(description = "척도 질문 코드 (COUNT 타입이면 null)", example = "Y1")
	private String targetQuestionCode;

	@Schema(description = "척도 질문 내용 (COUNT 타입이면 null)", example = "얼마나 잘 들으셨나요?")
	private String targetQuestionText;

	@Schema(description = "우선순위", example = "1")
	private Integer priority;

	@Schema(description = "수정일시")
	private LocalDateTime updatedAt;
}
