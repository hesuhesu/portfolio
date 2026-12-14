package com.hanahearing.consultation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
@Schema(description = "상담 전사문 C/A/R/P 분류 요청")
public class CapClassifyRequest {

	@NotBlank
	@Size(max = 50000)
	@Schema(description = "분류할 전사 원문")
	private String transcript;

	@Schema(description = "LLM 제공자(gemini/openai/claude)")
	private String llmProvider;

	@Schema(description = "가맹점 ID (DB STT 키 모드에서 franchise_stt_key 조회용, 필수)")
	private Long franchiseId;
}
