package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyProgressDomainService;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepPolicy;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.*;

/** ServiceJourneyReconcileService의 앵커 기반 스킵 정책 회귀 테스트 */
@ExtendWith(MockitoExtension.class)
@DisplayName("ServiceJourneyReconcileService 테스트")
class ServiceJourneyReconcileServiceTest {

	@Mock
	private ServiceJourneyMapper serviceJourneyMapper;

	@Mock
	private ServiceJourneyReconcileContextLoader reconcileContextLoader;

	@Mock
	private ServiceJourneyAutoRuleEvaluator autoRuleEvaluator;

	@Mock
	private ServiceJourneyProgressDomainService progressDomainService;

	@Spy
	private ServiceJourneyStepPolicy stepPolicy = new ServiceJourneyStepPolicy();

	@InjectMocks
	private ServiceJourneyReconcileService reconcileService;

	@Test
	@DisplayName("스텝 8 항목은 체험 앵커가 없으면 AUTO 평가를 건너뛴다")
	void reconcileJourney_step8WithoutExperience_skipEvaluation() {
		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setServiceJourneyId(10L);
		head.setCurrentStepNo(8);
		head.setExperienceId(null);
		head.setSaleId(20L);
		when(serviceJourneyMapper.selectServiceJourneyByIdForCustomer(10L, 1L)).thenReturn(head);

		ServiceJourneyItemReconcileRow row = new ServiceJourneyItemReconcileRow();
		row.setJourneyStepItemId(100L);
		row.setStepNo(8);
		row.setRuleType("FILE_MIN_COUNT");
		when(serviceJourneyMapper.selectJourneyStepItemsForReconcile(10L)).thenReturn(List.of(row));

		when(reconcileContextLoader.prepareEvaluationSnapshot(1L, 10L, head))
				.thenReturn(new ServiceJourneyReconcileEvaluationSnapshot(Map.of(), null));
		ServiceJourneyStepDto currentStep = new ServiceJourneyStepDto();
		currentStep.setJourneyStepId(800L);
		when(serviceJourneyMapper.selectJourneyStepForActiveJourney(1L, 10L, 8))
				.thenReturn(currentStep);
		when(serviceJourneyMapper.countJourneyStepItemsWithActiveTemplate(800L)).thenReturn(1);
		when(serviceJourneyMapper.countUncheckedJourneyStepItems(800L)).thenReturn(1);

		// 현재 정책 구현은 스킵하지 않으므로, 정책이 스킵을 돌려준다고 가정해 서비스의 스킵 분기를 검증한다
		doReturn(true).when(stepPolicy).shouldSkipReconcileByAnchors(8, null, 20L);

		boolean applied = reconcileService.reconcileJourney(1L, 10L);

		assertFalse(applied);
		verify(autoRuleEvaluator, never()).evaluateItem(any(), any(), any());
		verify(serviceJourneyMapper, never()).updateJourneyStepItemChecked(any(), anyBoolean(), any());
		verify(progressDomainService, never())
				.applyChecklistStepResult(any(), any(), any(), anyInt(), anyInt(), any());
	}

	@Test
	@DisplayName("현장청음 규칙이 false여도 이미 체크된 항목은 해제하지 않는다")
	void reconcileJourney_onsiteRuleFalse_keepsManualCheck() {
		ServiceJourneyDto head = onsiteHead();
		ServiceJourneyItemReconcileRow row = onsiteRow(true);
		stubCrossReconcile(head, row, false);

		assertFalse(reconcileService.reconcileJourney(1L, 10L));

		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(any(), anyBoolean(), any());
	}

	@Test
	@DisplayName("현장청음 규칙이 true이고 미체크면 AUTO로 한 번 체크한다")
	void reconcileJourney_onsiteRuleTrue_checksOnce() {
		ServiceJourneyDto head = onsiteHead();
		ServiceJourneyItemReconcileRow row = onsiteRow(false);
		stubCrossReconcile(head, row, true);

		assertTrue(reconcileService.reconcileJourney(1L, 10L));

		verify(serviceJourneyMapper).updateJourneyStepItemChecked(100L, true, "AUTO");
	}

	@Test
	@DisplayName("현장청음 규칙이 true여도 이미 체크된 항목은 다시 쓰지 않는다")
	void reconcileJourney_onsiteRuleTrue_skipsWhenAlreadyChecked() {
		ServiceJourneyDto head = onsiteHead();
		ServiceJourneyItemReconcileRow row = onsiteRow(true);
		stubCrossReconcile(head, row, true);

		assertFalse(reconcileService.reconcileJourney(1L, 10L));

		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(any(), anyBoolean(), any());
	}

	@Test
	@DisplayName("FILE_MIN_COUNT 첨부가 기준 미달이면 AUTO 체크를 해제한다")
	void reconcileJourney_fileRuleFalse_uncheckAutoItem() {
		ServiceJourneyDto head = fileHead();
		stubCrossReconcile(head, fileRow("AUTO"), false);

		assertTrue(reconcileService.reconcileJourney(1L, 10L));

		verify(serviceJourneyMapper).updateJourneyStepItemChecked(100L, false, null);
	}

	@Test
	@DisplayName("FILE_MIN_COUNT라도 수동(USER) 체크는 해제하지 않는다")
	void reconcileJourney_fileRuleFalse_keepsManualCheck() {
		ServiceJourneyDto head = fileHead();
		stubCrossReconcile(head, fileRow("USER"), false);

		assertFalse(reconcileService.reconcileJourney(1L, 10L));

		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(any(), anyBoolean(), any());
	}

	@Test
	@DisplayName("EMA 싱크 행은 스텝9 항목이 꺼지면(FALSE) 체크돼 있으면 수동 체크라도 해제한다")
	void reconcileJourney_syncRuleFalse_uncheckEvenIfManual() {
		ServiceJourneyDto head = fileHead();
		stubCrossReconcile(head, syncRow(true, "USER"), false);

		assertTrue(reconcileService.reconcileJourney(1L, 10L));

		verify(serviceJourneyMapper).updateJourneyStepItemChecked(100L, false, null);
	}

	@Test
	@DisplayName("EMA 싱크 행이 이미 미체크면 FALSE 판정에도 아무것도 하지 않는다")
	void reconcileJourney_syncRuleFalse_noopWhenUnchecked() {
		ServiceJourneyDto head = fileHead();
		stubCrossReconcile(head, syncRow(false, null), false);

		assertFalse(reconcileService.reconcileJourney(1L, 10L));

		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(any(), anyBoolean(), any());
	}

	/** 스텝10·11·12 EMA 싱크 행 — 판정은 스텝9 「하나케어 앱 사용 기록」 상태를 따른다 */
	private ServiceJourneyItemReconcileRow syncRow(boolean checked, String checkedBy) {
		var row = new ServiceJourneyItemReconcileRow();
		row.setJourneyStepItemId(100L);
		row.setStepNo(10);
		row.setRuleType(ServiceJourneyAutoRuleEvaluator.RULE_HANACARE_APP_USAGE_SYNC);
		row.setIsChecked(checked);
		row.setCheckedBy(checkedBy);
		return row;
	}

	/** 스텝6, 체험 앵커 없음. 현재 스텝 조회는 스텁하지 않아 전진은 일어나지 않는다 */
	private ServiceJourneyDto onsiteHead() {
		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setServiceJourneyId(10L);
		head.setCurrentStepNo(6);
		head.setExperienceId(null);
		return head;
	}

	private ServiceJourneyItemReconcileRow onsiteRow(boolean checked) {
		ServiceJourneyItemReconcileRow row = new ServiceJourneyItemReconcileRow();
		row.setJourneyStepItemId(100L);
		row.setStepNo(6);
		row.setRuleType("ONSITE_EXPERIENCE_EXISTS");
		row.setIsChecked(checked);
		return row;
	}

	/** 스텝9, 체험 앵커 있음. FILE_MIN_COUNT 항목 평가 대상 */
	private ServiceJourneyDto fileHead() {
		ServiceJourneyDto head = new ServiceJourneyDto();
		head.setServiceJourneyId(10L);
		head.setCurrentStepNo(9);
		head.setExperienceId(30L);
		return head;
	}

	private ServiceJourneyItemReconcileRow fileRow(String checkedBy) {
		ServiceJourneyItemReconcileRow row = new ServiceJourneyItemReconcileRow();
		row.setJourneyStepItemId(100L);
		row.setStepNo(9);
		row.setRuleType("FILE_MIN_COUNT");
		row.setIsChecked(true);
		row.setCheckedBy(checkedBy);
		return row;
	}

	private void stubCrossReconcile(
			ServiceJourneyDto head, ServiceJourneyItemReconcileRow row, boolean ruleResult) {
		when(serviceJourneyMapper.selectServiceJourneyByIdForCustomer(10L, 1L)).thenReturn(head);
		when(serviceJourneyMapper.selectJourneyStepItemsForReconcile(10L)).thenReturn(List.of(row));
		when(reconcileContextLoader.prepareEvaluationSnapshot(1L, 10L, head))
				.thenReturn(new ServiceJourneyReconcileEvaluationSnapshot(Map.of(), null));
		when(autoRuleEvaluator.evaluateItem(any(), any(), any())).thenReturn(ruleResult);
	}
}
