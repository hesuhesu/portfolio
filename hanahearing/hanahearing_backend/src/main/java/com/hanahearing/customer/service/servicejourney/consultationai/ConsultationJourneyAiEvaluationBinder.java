package com.hanahearing.customer.service.servicejourney.consultationai;

import com.hanahearing.customer.dto.servicejourney.ConsultationJourneyAiEvaluationDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * GET 체크리스트에 최신 AI 미체크 사유를 붙인다.
 * 고객 기준 judged_at 최신 시각의 행만 보고, step_no + item_label 정확 일치로 매핑한다.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ConsultationJourneyAiEvaluationBinder {

	private final ServiceJourneyMapper serviceJourneyMapper;

	/** 평가 행·체크리스트 항목을 묶는 키(stepNo, itemLabel) */
	private record StepItemKey(Integer stepNo, String itemLabel) {}

	/**
	 * 최신 판정의 is_passed=false 항목만 latestAiFailReason / latestAiFailJudgedAt 을 채운다.
	 * 통과이거나 해당 (stepNo, itemLabel) 이 없으면 버튼을 숨기기 위해 null 로 둔다.
	 * 체크 시각과 비교하지 않는다. GET은 최신 실패를 항상 붙이고, 화면은 미체크일 때만 사유를 보여
	 * 체크 후 해제하면 사유가 다시 보이게 한다.
	 */
	public void bindLatestFailReasons(Long customerId, List<ServiceJourneyItemDto> items) {
		if (customerId == null || items == null || items.isEmpty()) {
			return;
		}
		List<ConsultationJourneyAiEvaluationDto> latestRows =
				serviceJourneyMapper.selectLatestConsultationJourneyAiEvaluationsByCustomer(customerId);
		if (latestRows == null || latestRows.isEmpty()) {
			log.debug("[consultation-ai] GET overlay skip, no evaluation customerId={}", customerId);
			return;
		}
		Map<StepItemKey, ConsultationJourneyAiEvaluationDto> byStepAndLabel = new LinkedHashMap<>();
		for (ConsultationJourneyAiEvaluationDto row : latestRows) {
			StepItemKey key = stepItemKey(row.getStepNo(), row.getItemLabel());
			if (key == null) {
				continue;
			}
			byStepAndLabel.put(key, row);
		}
		int failMapped = 0;
		for (ServiceJourneyItemDto item : items) {
			StepItemKey key = stepItemKey(item.getStepNo(), item.getItemLabel());
			if (key == null) {
				continue;
			}
			ConsultationJourneyAiEvaluationDto row = byStepAndLabel.get(key);
			if (row == null || !Boolean.FALSE.equals(row.getIsPassed())) {
				item.setLatestAiFailReason(null);
				item.setLatestAiFailJudgedAt(null);
				continue;
			}
			item.setLatestAiFailReason(row.getReason() == null ? "" : row.getReason());
			item.setLatestAiFailJudgedAt(row.getJudgedAt());
			failMapped++;
		}
		log.debug(
				"[consultation-ai] GET overlay customerId={} latestRows={} failMapped={}",
				customerId,
				latestRows.size(),
				failMapped);
	}

	/** step_no 또는 item_label 이 비면 매칭하지 않는다 */
	private static StepItemKey stepItemKey(Integer stepNo, String itemLabel) {
		if (stepNo == null || itemLabel == null || itemLabel.isEmpty()) {
			return null;
		}
		return new StepItemKey(stepNo, itemLabel);
	}
}
