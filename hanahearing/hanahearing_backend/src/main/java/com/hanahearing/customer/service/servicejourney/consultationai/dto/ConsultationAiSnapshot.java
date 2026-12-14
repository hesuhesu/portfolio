package com.hanahearing.customer.service.servicejourney.consultationai.dto;

import com.hanahearing.consultation.dto.request.InsertConsultationReq;
import com.hanahearing.consultation.dto.request.UpdateConsultationReq;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/** 상담 저장 직후 AI 평가용 불변 입력 (요청 시점 스냅샷, transcript는 origin_record_text에도 저장됨) */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConsultationAiSnapshot {

	private Long customerId;
	private Long consultationId;
	private LocalDateTime consultationDate;
	private String type1;
	private String type2;
	private String title;
	/** UI「상담 내용」(STT·직접 입력). origin_record_text에도 저장되며, LLM 판정 입력으로도 쓴다 */
	private String transcript;
	private String complain;
	private String action;
	private String record;
	private String plan;

	/** POST 상담 등록 — customerId·consultationId 모두 req 기준 */
	public static ConsultationAiSnapshot from(InsertConsultationReq req) {
		return ConsultationAiSnapshot.builder()
				.customerId(req.getCustomerId())
				.consultationId(req.getConsultationId())
				.consultationDate(req.getConsultationDate())
				.type1(req.getType1())
				.type2(req.getType2())
				.title(req.getTitle())
				.transcript(req.getTranscript())
				.complain(req.getComplain())
				.action(req.getAction())
				.record(req.getRecord())
				.plan(req.getPlan())
				.build();
	}

	/** PUT 상담 수정 — customerId는 UpdateConsultationReq에 없어 호출부에서 전달 */
	public static ConsultationAiSnapshot from(UpdateConsultationReq req, Long customerId) {
		return ConsultationAiSnapshot.builder()
				.customerId(customerId)
				.consultationId(req.getConsultationId())
				.consultationDate(req.getConsultationDate())
				.type1(req.getType1())
				.type2(req.getType2())
				.title(req.getTitle())
				.transcript(req.getTranscript())
				.complain(req.getComplain())
				.action(req.getAction())
				.record(req.getRecord())
				.plan(req.getPlan())
				.build();
	}

	/** 상담 원문 또는 CARP 본문이 있을 때만 LLM 호출. 제목·상담 종류만으로는 호출하지 않음 */
	public boolean hasEvaluableContent() {
		return !isBlank(this.getTranscript())
				|| !isBlank(plainText(this.getComplain()))
				|| !isBlank(plainText(this.getAction()))
				|| !isBlank(plainText(this.getRecord()))
				|| !isBlank(plainText(this.getPlan()));
	}

	/** CARP 필드는 에디터 HTML로 올 수 있어 태그를 걷어낸 본문만 쓴다 */
	public static String plainText(String value) {
		if (value == null) {
			return "";
		}
		return value.replaceAll("<[^>]*>", " ").replace("&nbsp;", " ").trim();
	}

	private static boolean isBlank(String value) {
		return value == null || value.trim().isEmpty();
	}
}
