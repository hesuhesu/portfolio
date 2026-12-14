package com.hanahearing.consultation.dto.request;

import com.hanahearing.domain.Audiogram;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "상담 보고서 미리보기 생성 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConsultationReportPreviewReq {
	@Schema(description = "상담내용(C)")
	private String complain;

	@Schema(description = "상담내용(A)")
	private String action;

	@Schema(description = "상담내용(R)")
	private String record;

	@Schema(description = "상담내용(P)")
	private String plan;

	@Schema(description = "녹음 원본 텍스트")
	private String transcript;

	@Schema(description = "최근 오디오그램")
	private Audiogram audiogram;

	@Schema(description = "센터명")
	private String franchiseName;

	@Schema(description = "센터장명")
	private String managerName;

	@Schema(description = "LLM 제공자(gemini/openai/claude)")
	private String llmProvider;
}
