package com.hanahearing.customer.service.servicejourney.consultationai;

import com.hanahearing.customer.dto.servicejourney.ConsultationJourneyAiEvaluationDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

/** 고객 최신 judged_at 행을 step_no + item_label 정확 일치로 툴팁 필드에 올린다 */
@ExtendWith(MockitoExtension.class)
class ConsultationJourneyAiEvaluationBinderTest {

	private static final Long CUSTOMER_ID = 9L;
	private static final LocalDateTime JUDGED_AT = LocalDateTime.of(2026, 10, 25, 15, 2);

	private ServiceJourneyMapper mapper;
	private ConsultationJourneyAiEvaluationBinder binder;

	@BeforeEach
	void setUp() {
		mapper = mock(ServiceJourneyMapper.class);
		binder = new ConsultationJourneyAiEvaluationBinder(mapper);
	}

	@Test
	void bind_latestFail_setsReasonAndJudgedAt() {
		stubLatestRows(row("하나케어 앱 안내", false, "원문에 안내 없음"));
		ServiceJourneyItemDto item = item("하나케어 앱 안내");

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(item));

		assertThat(item.getLatestAiFailReason()).isEqualTo("원문에 안내 없음");
		assertThat(item.getLatestAiFailJudgedAt()).isEqualTo(JUDGED_AT);
	}

	@Test
	void bind_latestPass_hidesButtonEvenIfReasonPresent() {
		stubLatestRows(row("하나케어 앱 안내", true, "안내 완료"));
		ServiceJourneyItemDto item = item("하나케어 앱 안내");

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(item));

		assertThat(item.getLatestAiFailReason()).isNull();
		assertThat(item.getLatestAiFailJudgedAt()).isNull();
	}

	@Test
	void bind_labelNotInLatest_hidesButton() {
		stubLatestRows(row("하나케어 앱 안내", false, "안내 없음"));
		ServiceJourneyItemDto other = item("현장청음(카드생성)");

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(other));

		assertThat(other.getLatestAiFailReason()).isNull();
		assertThat(other.getLatestAiFailJudgedAt()).isNull();
	}

	@Test
	void bind_noRows_leavesFieldsNull() {
		when(mapper.selectLatestConsultationJourneyAiEvaluationsByCustomer(CUSTOMER_ID)).thenReturn(List.of());
		ServiceJourneyItemDto item = item("하나케어 앱 안내");

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(item));

		assertThat(item.getLatestAiFailReason()).isNull();
		assertThat(item.getLatestAiFailJudgedAt()).isNull();
	}

	@Test
	void bind_exactItemLabelOnly_doesNotFuzzyMatch() {
		stubLatestRows(row("하나케어 앱 안내", false, "안내 없음"));
		ServiceJourneyItemDto near = item("하나케어 앱 안내 ");

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(near));

		assertThat(near.getLatestAiFailReason()).isNull();
	}

	/** GET은 체크 여부와 무관하게 최신 fail을 붙인다. 화면은 미체크일 때만 사유를 보여 체크 후 해제 시 다시 보인다. */
	@Test
	void bind_keepsFailEvenWhenItemIsChecked() {
		stubLatestRows(row("하나케어 앱 안내", false, "원문에 안내 없음"));
		ServiceJourneyItemDto item = item("하나케어 앱 안내");
		item.setIsChecked(true);

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(item));

		assertThat(item.getLatestAiFailReason()).isEqualTo("원문에 안내 없음");
		assertThat(item.getLatestAiFailJudgedAt()).isEqualTo(JUDGED_AT);
	}

	@Test
	void bind_sameLabelDifferentStepNo_mapsEachFailIndependently() {
		String label = "하나히어링 전국 8대 무상수리서비스 안내";
		stubLatestRows(row(5, label, false, "상담 원문 미안내"), row(12, label, false, "정기관리 원문 미안내"));
		ServiceJourneyItemDto step5 = item(5, label);
		ServiceJourneyItemDto step12 = item(12, label);

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(step5, step12));

		assertThat(step5.getLatestAiFailReason()).isEqualTo("상담 원문 미안내");
		assertThat(step12.getLatestAiFailReason()).isEqualTo("정기관리 원문 미안내");
	}

	@Test
	void bind_sameLabel_doesNotCopyFailToOtherStep() {
		String label = "하나히어링 전국 8대 무상수리서비스 안내";
		stubLatestRows(row(5, label, false, "상담 원문 미안내"), row(12, label, true, "정기관리 안내 완료"));
		ServiceJourneyItemDto step5 = item(5, label);
		ServiceJourneyItemDto step12 = item(12, label);

		binder.bindLatestFailReasons(CUSTOMER_ID, List.of(step5, step12));

		assertThat(step5.getLatestAiFailReason()).isEqualTo("상담 원문 미안내");
		assertThat(step12.getLatestAiFailReason()).isNull();
		assertThat(step12.getLatestAiFailJudgedAt()).isNull();
	}

	private void stubLatestRows(ConsultationJourneyAiEvaluationDto... rows) {
		when(mapper.selectLatestConsultationJourneyAiEvaluationsByCustomer(CUSTOMER_ID))
				.thenReturn(List.of(rows));
	}

	private static ConsultationJourneyAiEvaluationDto row(String itemLabel, boolean isPassed, String reason) {
		return row(5, itemLabel, isPassed, reason);
	}

	private static ConsultationJourneyAiEvaluationDto row(
			int stepNo, String itemLabel, boolean isPassed, String reason) {
		ConsultationJourneyAiEvaluationDto dto = new ConsultationJourneyAiEvaluationDto();
		dto.setEvaluationId(1L);
		dto.setConsultationId(77L);
		dto.setTemplateItemId(501L);
		dto.setStepNo(stepNo);
		dto.setItemLabel(itemLabel);
		dto.setIsPassed(isPassed);
		dto.setReason(reason);
		dto.setJudgedAt(JUDGED_AT);
		return dto;
	}

	private static ServiceJourneyItemDto item(String label) {
		return item(5, label);
	}

	private static ServiceJourneyItemDto item(int stepNo, String label) {
		ServiceJourneyItemDto dto = new ServiceJourneyItemDto();
		dto.setJourneyStepItemId(100L);
		dto.setStepNo(stepNo);
		dto.setItemLabel(label);
		return dto;
	}
}
