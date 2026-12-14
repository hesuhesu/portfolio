package com.hanahearing.customer.service.servicejourney.consultationai;

import com.hanahearing.customer.dto.servicejourney.ConsultationJourneyAiEvaluationDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalRow;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * LLM 평가 결과를 체크리스트 항목당 1행으로 적재하고,
 * is_passed=true 이면서 아직 미체크인 항목만 journey_step_item AUTO 체크한다.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyConsultationAiApplier {

	/** reconcile·PATCH와 동일 — 규칙 엔진 AUTO와 구분되는 consultation-ai 전용 표기 */
	private static final String AUTO = "AUTO";
	/** LLM reason 과도한 길이 방어. 툴팁 표시 범위를 넘지 않게 자른다 */
	private static final int MAX_REASON_LENGTH = 2000;

	private final ServiceJourneyMapper serviceJourneyMapper;

	/**
	 * 평가 배열을 상담 1회 이력으로 INSERT하고, 통과·미체크 항목만 AUTO 체크한다.
	 * 같은 저장의 행은 INSERT 한 문장의 NOW() 로 judged_at 을 맞춘다.
	 */
	public int apply(
			Long consultationId,
			List<ConsultationAiEvalRow> evaluations,
			List<ConsultationAiEvalCandidate> candidates) {
		Map<Long, ConsultationAiEvalCandidate> candidateByTemplateId = new HashMap<>();
		for (ConsultationAiEvalCandidate c : candidates) {
			candidateByTemplateId.put(c.templateItemId(), c);
		}

		List<ConsultationJourneyAiEvaluationDto> rows =
				buildRows(consultationId, evaluations, candidateByTemplateId);
		persistRows(rows);

		int applied = 0;
		for (ConsultationAiEvalRow eval : evaluations) {
			ConsultationAiEvalCandidate candidate = candidateByTemplateId.get(eval.templateItemId());
			if (candidate == null) {
				continue;
			}
			if (!eval.isPassed()) {
				continue;
			}
			if (candidate.alreadyChecked()) {
				continue;
			}
			serviceJourneyMapper.updateJourneyStepItemChecked(
					candidate.journeyStepItemId(), true, AUTO);
			applied++;
			log.debug(
					"[consultation-ai] AUTO check templateItemId={} reason={}",
					eval.templateItemId(),
					eval.reason());
		}
		log.info(
				"[consultation-ai] apply done consultationId={} applied={} evaluationRows={}",
				consultationId,
				applied,
				rows.size());
		return applied;
	}

	/** LLM 평가와 후보의 item_label·step_no 를 결합해 저장 행을 만든다 */
	private List<ConsultationJourneyAiEvaluationDto> buildRows(
			Long consultationId,
			List<ConsultationAiEvalRow> evaluations,
			Map<Long, ConsultationAiEvalCandidate> candidateByTemplateId) {
		List<ConsultationJourneyAiEvaluationDto> rows = new ArrayList<>();
		if (consultationId == null || evaluations == null) {
			return rows;
		}
		for (ConsultationAiEvalRow eval : evaluations) {
			ConsultationAiEvalCandidate candidate = candidateByTemplateId.get(eval.templateItemId());
			if (candidate == null || candidate.itemLabel() == null || candidate.itemLabel().isBlank()) {
				continue;
			}
			ConsultationJourneyAiEvaluationDto row = new ConsultationJourneyAiEvaluationDto();
			row.setConsultationId(consultationId);
			row.setTemplateItemId(eval.templateItemId());
			row.setStepNo(candidate.stepNo());
			row.setItemLabel(candidate.itemLabel());
			row.setIsPassed(eval.isPassed());
			row.setReason(trimReason(eval.reason()));
			rows.add(row);
		}
		return rows;
	}

	/** 평가가 있으면 항목당 1행 INSERT. 배열이 비면 이력을 남기지 않는다 */
	private void persistRows(List<ConsultationJourneyAiEvaluationDto> rows) {
		if (rows == null || rows.isEmpty()) {
			log.debug("[consultation-ai] skip evaluation insert rows={}", rows == null ? 0 : rows.size());
			return;
		}
		serviceJourneyMapper.insertConsultationJourneyAiEvaluations(rows);
		log.info(
				"[consultation-ai] persist evaluations consultationId={} evaluationCount={}",
				rows.get(0).getConsultationId(),
				rows.size());
	}

	private static String trimReason(String raw) {
		if (raw == null) {
			return "";
		}
		String trimmed = raw.trim();
		if (trimmed.length() <= MAX_REASON_LENGTH) {
			return trimmed;
		}
		return trimmed.substring(0, MAX_REASON_LENGTH);
	}
}
