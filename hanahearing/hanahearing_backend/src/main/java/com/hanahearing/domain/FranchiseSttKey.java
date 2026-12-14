package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

/** 가맹점별 STT/LLM API 키 (ChatGPT·Gemini·Claude). */
@Data
public class FranchiseSttKey {

	@Schema(description = "가맹점 STT 키 ID")
	private Long franchiseSttKeyId;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "ChatGPT API 키")
	private String chatgptKey;

	@Schema(description = "Gemini API 키")
	private String geminiKey;

	@Schema(description = "Claude API 키")
	private String claudeKey;
}
