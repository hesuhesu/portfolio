package com.hanahearing.customer.service.servicejourney.reconcile;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
@DisplayName("HanacareAppUsageAutoCheckService 테스트")
class HanacareAppUsageAutoCheckServiceTest {

	@Mock
	private ServiceJourneyMapper serviceJourneyMapper;

	@Mock
	private ServiceJourneyReconcileService serviceJourneyReconcileService;

	@InjectMocks
	private HanacareAppUsageAutoCheckService service;

	@Test
	@DisplayName("스텝8 인증 체크 + 앱 코드 존재 + 사용 기록 OFF 이면 AUTO로 ON 하고 reconcile 한다")
	void onTrialAuthChecked_turnsUsageRecordOnAndReconciles() {
		when(serviceJourneyMapper.selectJourneyStepItemsForReconcile(10L))
				.thenReturn(List.of(trialRow(true), usageRow(false)));
		when(serviceJourneyMapper.existsMoAppCodeForCustomer(1L)).thenReturn(1);

		service.onTrialAuthChecked(1L, 10L);

		verify(serviceJourneyMapper).updateJourneyStepItemChecked(500L, true, "AUTO");
		verify(serviceJourneyReconcileService).reconcileJourney(1L, 10L);
	}

	@Test
	@DisplayName("스텝8 인증이 미체크면 앱 코드가 있어도 아무것도 하지 않는다")
	void onTrialAuthChecked_trialUnchecked_doesNothing() {
		when(serviceJourneyMapper.selectJourneyStepItemsForReconcile(10L))
				.thenReturn(List.of(trialRow(false), usageRow(false)));

		service.onTrialAuthChecked(1L, 10L);

		verify(serviceJourneyMapper, never()).existsMoAppCodeForCustomer(any());
		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(any(), anyBoolean(), any());
		verify(serviceJourneyReconcileService, never()).reconcileJourney(any(), any());
	}

	@Test
	@DisplayName("앱 코드가 없으면 스텝8 인증이 체크돼 있어도 발동하지 않는다")
	void onTrialAuthChecked_noAppCode_doesNothing() {
		when(serviceJourneyMapper.selectJourneyStepItemsForReconcile(10L))
				.thenReturn(List.of(trialRow(true), usageRow(false)));
		when(serviceJourneyMapper.existsMoAppCodeForCustomer(1L)).thenReturn(0);

		service.onTrialAuthChecked(1L, 10L);

		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(any(), anyBoolean(), any());
		verify(serviceJourneyReconcileService, never()).reconcileJourney(any(), any());
	}

	@Test
	@DisplayName("사용 기록이 이미 ON이면 AUTO로 덮어쓰지 않는다 (수동 체크 보존)")
	void onTrialAuthChecked_usageRecordAlreadyOn_keepsState() {
		when(serviceJourneyMapper.selectJourneyStepItemsForReconcile(10L))
				.thenReturn(List.of(trialRow(true), usageRow(true)));
		when(serviceJourneyMapper.existsMoAppCodeForCustomer(1L)).thenReturn(1);

		service.onTrialAuthChecked(1L, 10L);

		verify(serviceJourneyMapper, never())
				.updateJourneyStepItemChecked(any(), anyBoolean(), any());
		verify(serviceJourneyReconcileService, never()).reconcileJourney(any(), any());
	}

	@Test
	@DisplayName("앱 코드 신규 발급 시 스텝8 인증이 이미 체크돼 있으면 사용 기록을 ON 한다")
	void onAppCodeIssued_trialAlreadyChecked_turnsUsageRecordOn() {
		when(serviceJourneyMapper.selectLatestActiveJourneyByCustomer(1L))
				.thenReturn(journey(10L));
		when(serviceJourneyMapper.selectJourneyStepItemsForReconcile(10L))
				.thenReturn(List.of(trialRow(true), usageRow(false)));
		when(serviceJourneyMapper.existsMoAppCodeForCustomer(1L)).thenReturn(1);

		service.onAppCodeIssued(1L);

		verify(serviceJourneyMapper).updateJourneyStepItemChecked(500L, true, "AUTO");
		verify(serviceJourneyReconcileService).reconcileJourney(1L, 10L);
	}

	@Test
	@DisplayName("활성 여정이 없으면 앱 코드 발급 훅은 아무것도 하지 않는다 (헤더 생성 없음)")
	void onAppCodeIssued_noActiveJourney_doesNothing() {
		when(serviceJourneyMapper.selectLatestActiveJourneyByCustomer(1L)).thenReturn(null);

		service.onAppCodeIssued(1L);

		verify(serviceJourneyMapper, never()).selectJourneyStepItemsForReconcile(any());
		verify(serviceJourneyReconcileService, never()).reconcileJourney(any(), any());
	}

	private static ServiceJourneyItemReconcileRow trialRow(boolean checked) {
		var row = new ServiceJourneyItemReconcileRow();
		row.setStepNo(8);
		row.setItemLabel(HanacareAppUsageAutoCheckService.TRIAL_AUTH_LABEL);
		row.setIsChecked(checked);
		return row;
	}

	private static ServiceJourneyItemReconcileRow usageRow(boolean checked) {
		var row = new ServiceJourneyItemReconcileRow();
		row.setJourneyStepItemId(500L);
		row.setStepNo(9);
		row.setItemLabel(HanacareAppUsageAutoCheckService.USAGE_RECORD_LABEL);
		row.setIsChecked(checked);
		return row;
	}

	private static ServiceJourneyDto journey(long serviceJourneyId) {
		ServiceJourneyDto journey = new ServiceJourneyDto();
		journey.setServiceJourneyId(serviceJourneyId);
		return journey;
	}
}
