package com.hanahearing.consultation.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "C/A/R/P 분류 결과(에디터용 HTML)")
public record CapClassifyResult(
		@Schema(description = "Complain") String complain,
		@Schema(description = "Action") String action,
		@Schema(description = "Record") String record,
		@Schema(description = "Plan") String plan,
		@Schema(description = "화자(상담원) 발화 임시 분리 텍스트") String speakerText,
		@Schema(description = "청자(고객·보호자) 발화 임시 분리 텍스트") String listenerText) {
}
