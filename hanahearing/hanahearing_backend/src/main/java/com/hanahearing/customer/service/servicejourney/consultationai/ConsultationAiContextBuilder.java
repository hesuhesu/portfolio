package com.hanahearing.customer.service.servicejourney.consultationai;

import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiSnapshot;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** 상담 AI LLM user JSON — consultation 맵·evaluableItems 조립 */
@Component
@RequiredArgsConstructor
public class ConsultationAiContextBuilder {

	/** LLM user 메시지 본문 Map (consultation + evaluableItems) */
	public Map<String, Object> buildUserPayload(
			ConsultationAiSnapshot snapshot, List<ConsultationAiEvalCandidate> candidates) {
		Map<String, Object> userPayload = new LinkedHashMap<>();
		userPayload.put("consultation", buildConsultationMap(snapshot));
		userPayload.put(
				"evaluableItems",
				candidates.stream()
						.map(c -> {
							Map<String, Object> item = new LinkedHashMap<>();
							item.put("templateItemId", c.templateItemId());
							item.put("stepNo", c.stepNo());
							item.put("itemLabel", c.itemLabel());
							item.put("acceptanceCriteria", c.acceptanceCriteria());
							return item;
						})
						.toList());
		return userPayload;
	}

	private Map<String, Object> buildConsultationMap(ConsultationAiSnapshot snapshot) {
		Map<String, Object> map = new LinkedHashMap<>();
		map.put("consultationId", snapshot.getConsultationId());
		map.put("consultationDate", snapshot.getConsultationDate());
		map.put("type1", snapshot.getType1());
		map.put("type2", snapshot.getType2());
		map.put("title", snapshot.getTitle());
		map.put("consultationContent", snapshot.getTranscript());
		map.put("complain", ConsultationAiSnapshot.plainText(snapshot.getComplain()));
		map.put("action", ConsultationAiSnapshot.plainText(snapshot.getAction()));
		map.put("record", ConsultationAiSnapshot.plainText(snapshot.getRecord()));
		map.put("plan", ConsultationAiSnapshot.plainText(snapshot.getPlan()));
		return map;
	}
}
