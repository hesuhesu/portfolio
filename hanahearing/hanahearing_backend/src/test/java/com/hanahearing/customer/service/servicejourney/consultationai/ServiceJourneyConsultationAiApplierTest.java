package com.hanahearing.customer.service.servicejourney.consultationai;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import com.hanahearing.customer.dto.servicejourney.ConsultationJourneyAiEvaluationDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalCandidate;
import com.hanahearing.customer.service.servicejourney.consultationai.dto.ConsultationAiEvalRow;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.junit.jupiter.MockitoExtension;

/** is_passed=true → AUTO 체크+항목 행 적재, false → 행만 적재 */
@ExtendWith(MockitoExtension.class)
class ServiceJourneyConsultationAiApplierTest {

	private static final Long CONSULTATION_ID = 77L;

	private ServiceJourneyMapper mapper;
	private ServiceJourneyConsultationAiApplier applier;

	@BeforeEach
	void setUp() {
		mapper = mock(ServiceJourneyMapper.class);
		applier = new ServiceJourneyConsultationAiApplier(mapper);
	}

	@Test
	void apply_passAndUnchecked_updatesMapperAndPersistsRows() {
		var candidate = new ConsultationAiEvalCandidate(501L, 100L, 5, "하나케어 앱 안내", "criteria", false);
		var eval = new ConsultationAiEvalRow(501L, true, "ok");

		int applied = applier.apply(CONSULTATION_ID, List.of(eval), List.of(candidate));

		assertThat(applied).isEqualTo(1);
		verify(mapper).updateJourneyStepItemChecked(100L, true, "AUTO");
		assertRows(CONSULTATION_ID, 1, "하나케어 앱 안내", true, "ok");
	}

	@Test
	void apply_alreadyChecked_skipsCheckButPersistsPassedRow() {
		var candidate = new ConsultationAiEvalCandidate(501L, 100L, 5, "하나케어 앱 안내", "criteria", true);
		var eval = new ConsultationAiEvalRow(501L, true, "ok");

		int applied = applier.apply(CONSULTATION_ID, List.of(eval), List.of(candidate));

		assertThat(applied).isZero();
		verify(mapper, never()).updateJourneyStepItemChecked(eq(100L), eq(true), eq("AUTO"));
		assertRows(CONSULTATION_ID, 1, "하나케어 앱 안내", true, "ok");
	}

	@Test
	void apply_fail_insertsRowAndDoesNotCheck() {
		var candidate = new ConsultationAiEvalCandidate(501L, 100L, 5, "하나케어 앱 안내", "criteria", false);
		var eval = new ConsultationAiEvalRow(501L, false, "원문에 12단계 임상 프로토콜 안내가 없음");

		assertThat(applier.apply(CONSULTATION_ID, List.of(eval), List.of(candidate))).isZero();
		verify(mapper, never()).updateJourneyStepItemChecked(eq(100L), eq(true), eq("AUTO"));
		assertRows(CONSULTATION_ID, 1, "하나케어 앱 안내", false, "원문에 12단계 임상 프로토콜 안내가 없음");
	}

	@Test
	void apply_twoItems_persistsTwoRows() {
		var c1 = new ConsultationAiEvalCandidate(501L, 100L, 5, "하나케어 앱 안내", "c", false);
		var c2 = new ConsultationAiEvalCandidate(502L, 101L, 6, "HAF360 가상음향환경 시뮬레이션", "c", false);
		var e1 = new ConsultationAiEvalRow(501L, true, "ok");
		var e2 = new ConsultationAiEvalRow(502L, false, "기록 없음");

		assertThat(applier.apply(CONSULTATION_ID, List.of(e1, e2), List.of(c1, c2))).isEqualTo(1);

		ArgumentCaptor<List<ConsultationJourneyAiEvaluationDto>> captor = listCaptor();
		verify(mapper).insertConsultationJourneyAiEvaluations(captor.capture());
		List<ConsultationJourneyAiEvaluationDto> rows = captor.getValue();
		assertThat(rows).hasSize(2);
		assertThat(rows.get(0).getItemLabel()).isEqualTo("하나케어 앱 안내");
		assertThat(rows.get(0).getIsPassed()).isTrue();
		assertThat(rows.get(0).getStepNo()).isEqualTo(5);
		assertThat(rows.get(1).getItemLabel()).isEqualTo("HAF360 가상음향환경 시뮬레이션");
		assertThat(rows.get(1).getIsPassed()).isFalse();
		assertThat(rows.get(1).getStepNo()).isEqualTo(6);
	}

	@Test
	void apply_emptyEvaluations_doesNotInsert() {
		assertThat(applier.apply(CONSULTATION_ID, List.of(), List.of())).isZero();
		verify(mapper, never()).insertConsultationJourneyAiEvaluations(any());
		verify(mapper, never()).updateJourneyStepItemChecked(anyLong(), anyBoolean(), any());
	}

	@Test
	void apply_blankReason_stillInsertsRow() {
		var candidate = new ConsultationAiEvalCandidate(501L, 100L, 5, "하나케어 앱 안내", "criteria", false);
		var eval = new ConsultationAiEvalRow(501L, false, "   ");

		assertThat(applier.apply(CONSULTATION_ID, List.of(eval), List.of(candidate))).isZero();
		assertRows(CONSULTATION_ID, 1, "하나케어 앱 안내", false, "");
		verify(mapper, never()).updateJourneyStepItemChecked(anyLong(), anyBoolean(), any());
	}

	@SuppressWarnings("unchecked")
	private static ArgumentCaptor<List<ConsultationJourneyAiEvaluationDto>> listCaptor() {
		return ArgumentCaptor.forClass(List.class);
	}

	private void assertRows(
			Long consultationId, int expectedSize, String itemLabel, boolean isPassed, String reason) {
		ArgumentCaptor<List<ConsultationJourneyAiEvaluationDto>> captor = listCaptor();
		verify(mapper).insertConsultationJourneyAiEvaluations(captor.capture());
		List<ConsultationJourneyAiEvaluationDto> rows = captor.getValue();
		assertThat(rows).hasSize(expectedSize);
		assertThat(rows.get(0).getConsultationId()).isEqualTo(consultationId);
		assertThat(rows.get(0).getItemLabel()).isEqualTo(itemLabel);
		assertThat(rows.get(0).getIsPassed()).isEqualTo(isPassed);
		assertThat(rows.get(0).getReason()).isEqualTo(reason);
		assertThat(rows.get(0).getStepNo()).isEqualTo(5);
		assertThat(rows.get(0).getTemplateItemId()).isEqualTo(501L);
	}
}
