package com.hanahearing.customer.service.servicejourney.consultationai;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.service.servicejourney.consultationai.criteria.AnosConsultationEvaluationCriteria;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.AnosEvaluableCriterionItem;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** criteria 22항 전체 ↔ 활성 여정 reconcile 행을 (stepNo, itemLabel)로 결합 */
@Component
@RequiredArgsConstructor
public class ConsultationAiCandidateBuilder {

	private final AnosConsultationEvaluationCriteria evaluationCriteria;

	public List<ConsultationAiEvalCandidate> build(List<ServiceJourneyItemReconcileRow> reconcileRows) {
		Map<String, ServiceJourneyItemReconcileRow> rowByKey = new HashMap<>();
		for (ServiceJourneyItemReconcileRow row : reconcileRows) {
			if (row.getStepNo() == null || row.getItemLabel() == null) {
				continue;
			}
			rowByKey.put(row.getStepNo() + "\0" + row.getItemLabel(), row);
		}

		List<ConsultationAiEvalCandidate> out = new ArrayList<>();
		for (AnosEvaluableCriterionItem criterion : evaluationCriteria.allItems()) {
			ServiceJourneyItemReconcileRow row =
					rowByKey.get(criterion.getStepNo() + "\0" + criterion.getItemLabel());
			if (row == null || row.getTemplateItemId() == null || row.getJourneyStepItemId() == null) {
				continue;
			}
			out.add(
					new ConsultationAiEvalCandidate(
							row.getTemplateItemId(),
							row.getJourneyStepItemId(),
							criterion.getStepNo(),
							criterion.getItemLabel(),
							criterion.getAcceptanceCriteria(),
							Boolean.TRUE.equals(row.getIsChecked())));
		}
		return out;
	}
}
