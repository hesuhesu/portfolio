package com.hanahearing.customer.service.servicejourney.consultationai.criteria;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.AnosEvaluableCriteriaDataset;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.AnosEvaluableCriterionItem;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.List;

/** ANOS 상담 평가 24항목 정본 (classpath JSON) */
@Component
@RequiredArgsConstructor
@Slf4j
public class AnosConsultationEvaluationCriteria {

	private static final String RESOURCE =
			"service-journey/anos-consultation-evaluable-criteria.json";

	private static final int EXPECTED_ITEM_COUNT = 24;

	private final ObjectMapper objectMapper;

	private List<AnosEvaluableCriterionItem> items = List.of();

	/** anos-consultation-evaluable-criteria.json — 스텝1 CID·전화상담 기록 포함 24항목 */
	@PostConstruct
	public void load() throws IOException {
		ClassPathResource resource = new ClassPathResource(RESOURCE);
		try (InputStream in = resource.getInputStream()) {
			AnosEvaluableCriteriaDataset dataset =
					objectMapper.readValue(in, AnosEvaluableCriteriaDataset.class);
			if (dataset.getItems() == null) {
				throw new IllegalStateException("criteria items is null: " + RESOURCE);
			}
			items = List.copyOf(dataset.getItems());
		}
		if (items.size() != EXPECTED_ITEM_COUNT) {
			log.warn(
					"[consultation-ai] criteria item count expected={} actual={} resource={}",
					EXPECTED_ITEM_COUNT,
					items.size(),
					RESOURCE);
		}
		log.info("[consultation-ai] loaded {} evaluable criteria from {}", items.size(), RESOURCE);
	}

	public List<AnosEvaluableCriterionItem> allItems() {
		return items;
	}

	/** 방어용 불변 뷰 */
	public List<AnosEvaluableCriterionItem> immutableItems() {
		return Collections.unmodifiableList(items);
	}
}
