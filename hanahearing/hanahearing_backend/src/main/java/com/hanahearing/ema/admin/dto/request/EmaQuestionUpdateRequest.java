package com.hanahearing.ema.admin.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class EmaQuestionUpdateRequest {

	@Schema(description = "질문 텍스트", example = "지금 보청기를 착용하고 계신가요?", requiredMode = Schema.RequiredMode.REQUIRED)
	@NotBlank(message = "질문 텍스트는 필수입니다.")
	private String text;

	@Schema(description = "시작 질문 여부", example = "false")
	private Boolean isStart;

	@Schema(description = "다중 응답 허용 여부", example = "false")
	private Boolean isMultiResponse;
}
