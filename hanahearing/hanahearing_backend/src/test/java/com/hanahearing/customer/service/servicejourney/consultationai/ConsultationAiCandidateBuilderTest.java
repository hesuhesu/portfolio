package com.hanahearing.customer.service.servicejourney.consultationai;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.service.servicejourney.consultationai.criteria.AnosConsultationEvaluationCriteria;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiSnapshot;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

/** criteria 22항 ∩ reconcile (stepNo, itemLabel) 매칭 */
class ConsultationAiCandidateBuilderTest {

	private ConsultationAiCandidateBuilder builder;

	@BeforeEach
	void setUp() throws Exception {
		AnosConsultationEvaluationCriteria criteria =
				new AnosConsultationEvaluationCriteria(new ObjectMapper());
		criteria.load();
		builder = new ConsultationAiCandidateBuilder(criteria);
	}

	@Test
	void hasEvaluableContent_transcriptOrCarp_returnsTrue() {
		assertThat(
						ConsultationAiSnapshot.builder().transcript("상담 원문").build().hasEvaluableContent())
				.isTrue();
		// CARP 본문만 있어도 LLM을 호출한다
		assertThat(
						ConsultationAiSnapshot.builder().complain("불편 호소").build().hasEvaluableContent())
				.isTrue();
	}

	@Test
	void hasEvaluableContent_emptyEditorHtml_returnsFalse() {
		// 에디터가 빈 본문을 HTML 태그만으로 저장한 경우는 원문이 없는 것으로 본다
		assertThat(
						ConsultationAiSnapshot.builder().complain("<p><br></p>").build().hasEvaluableContent())
				.isFalse();
	}

	@Test
	void hasEvaluableContent_allBlank_returnsFalse() {
		assertThat(ConsultationAiSnapshot.builder().build().hasEvaluableContent()).isFalse();
	}

	@Test
	void build_matchesAllCriteriaStepsWhenRowsPresent() {
		ServiceJourneyItemReconcileRow step5 = new ServiceJourneyItemReconcileRow();
		step5.setJourneyStepItemId(100L);
		step5.setTemplateItemId(501L);
		step5.setStepNo(5);
		step5.setItemLabel("하나케어 앱 안내");
		step5.setIsChecked(false);

		ServiceJourneyItemReconcileRow step6 = new ServiceJourneyItemReconcileRow();
		step6.setJourneyStepItemId(101L);
		step6.setTemplateItemId(502L);
		step6.setStepNo(6);
		step6.setItemLabel("HAF360 가상음향환경 시뮬레이션");
		step6.setIsChecked(false);

		assertThat(builder.build(List.of(step5, step6))).hasSize(2);
	}

	@Test
	void build_unknownLabel_skips() {
		ServiceJourneyItemReconcileRow row = new ServiceJourneyItemReconcileRow();
		row.setJourneyStepItemId(100L);
		row.setTemplateItemId(999L);
		row.setStepNo(5);
		row.setItemLabel("존재하지 않는 항목");
		row.setIsChecked(false);

		assertThat(builder.build(List.of(row))).isEmpty();
	}
}
