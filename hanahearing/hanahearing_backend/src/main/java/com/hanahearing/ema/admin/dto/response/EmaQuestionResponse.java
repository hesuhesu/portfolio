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
public class EmaQuestionResponse {

	@Schema(description = "질문 ID", example = "1")
	private Long emaQuestionId;

	@Schema(description = "질문 코드", example = "Q1")
	private String code;

	@Schema(description = "질문 텍스트", example = "지금 보청기를 착용하고 계신가요?")
	private String text;

	@Schema(description = "시작 질문 여부")
	private Boolean isStart;

	@Schema(description = "다중 응답 허용 여부")
	private Boolean isMultiResponse;

	@Schema(description = "활성 여부")
	private Boolean isActive;

	@Schema(description = "기본 분기 규칙 존재 여부")
	private Boolean hasDefaultRule;

	@Schema(description = "활성 문항 존재 여부")
	private Boolean hasQuestionItems;

	@Schema(description = "생성일시")
	private LocalDateTime createdAt;

	@Schema(description = "수정일시")
	private LocalDateTime updatedAt;
}
