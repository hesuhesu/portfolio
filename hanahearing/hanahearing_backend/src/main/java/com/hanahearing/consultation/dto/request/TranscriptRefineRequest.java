package com.hanahearing.consultation.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
@Schema(description = "telephony 실시간 전사 초안 → LLM 텍스트 보정 요청")
public class TranscriptRefineRequest {

	@NotBlank
	@Size(max = 50_000)
	@Schema(description = "보정할 전사 초안(현재 녹음 구간)")
	private String transcript;
}
