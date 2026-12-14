package com.hanahearing.consultation.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/** 상담 수정 요청 — transcript는 origin_record_text에 저장되고, 저장 직후 서비스 여정 AI 평가에도 사용 */
@Schema(description = "상담 수정 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateConsultationReq {

	@Schema(description = "상담ID")
	private Long consultationId;


	@Schema(description = "상담일시")
	@NotNull(message = "상담일시가 없습니다.")
	private LocalDateTime consultationDate;

	@Schema(description = "보청기 정보(보유보청기ID)")
	@NotNull(message = "보청기 정보가 없습니다.")
	private String hearingAidInfoId;

	@Schema(description = "상담 분류1")
	private String type1;

	@Schema(description = "상담 분류2")
	private String type2;

	@Schema(description = "상담 제목")
	@NotNull(message = "상담 제목이 없습니다.")
	private String title;

	@Schema(description = "상담내용(C)")
	private String complain;

	@Schema(description = "상담내용(A)")
	private String action;

	@Schema(description = "상담내용(R)")
	private String record;

	@Schema(description = "상담내용(P)")
	private String plan;

	@Schema(description = "녹음 원본")
	private String transcript;

	Boolean isSkipSend = false;
}
