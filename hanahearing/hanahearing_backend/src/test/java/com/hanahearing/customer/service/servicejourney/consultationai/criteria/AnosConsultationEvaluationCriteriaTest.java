package com.hanahearing.customer.service.servicejourney.consultationai.criteria;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.AnosEvaluableCriterionItem;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

/** classpath anos-consultation-evaluable-criteria.json 로드 */
class AnosConsultationEvaluationCriteriaTest {

	private AnosConsultationEvaluationCriteria criteria;

	@BeforeEach
	void setUp() throws Exception {
		criteria = new AnosConsultationEvaluationCriteria(new ObjectMapper());
		criteria.load();
	}

	@Test
	void load_contains24Items() {
		assertThat(criteria.allItems()).hasSize(24);
	}

	@Test
	void allItems_step1ContainsCidRecord() {
		var step1 =
				criteria.allItems().stream().filter(item -> item.getStepNo() == 1).toList();
		assertThat(step1)
				.extracting(AnosEvaluableCriterionItem::getItemLabel)
				.contains("CID 선별 및 전화상담 기록");
	}

	@Test
	void allItems_step10ContainsSoundSetting() {
		var step10 =
				criteria.allItems().stream().filter(item -> item.getStepNo() == 10).toList();
		assertThat(step10)
				.extracting(AnosEvaluableCriterionItem::getItemLabel)
				.contains("소리 세팅 미세 조절");
	}

	@Test
	void allItems_step5ContainsHanaCareApp() {
		var step5 =
				criteria.allItems().stream().filter(item -> item.getStepNo() == 5).toList();
		assertThat(step5).isNotEmpty();
		assertThat(step5)
				.extracting(AnosEvaluableCriterionItem::getItemLabel)
				.contains("하나케어 앱 안내");
	}
}
