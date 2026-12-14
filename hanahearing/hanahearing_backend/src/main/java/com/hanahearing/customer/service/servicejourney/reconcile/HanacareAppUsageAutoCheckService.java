package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 스텝9 「하나케어 앱 사용 기록」 자동 발동.
 * <p>조건: 스텝8 「하나케어(본인/보호자) 앱 활성화 및 Trial(EMA, 첫 착용 가이드) 인증」 체크 AND 하나케어 앱 코드(mo_app_code) 존재.
 * 두 조건 중 나중에 성립하는 이벤트 시점에 한 번만 ON 한다. reconcile(상세 진입)에서 매번 재평가하지 않으므로
 * 사용자가 수동으로 끈 상태는 되돌려지지 않는다. 체크 변경 후 EMA 싱크는 reconcile 이 맞춘다.
 */
@Service
@RequiredArgsConstructor
public class HanacareAppUsageAutoCheckService {

	/** 스텝9 「하나케어 앱 사용 기록」 라벨 — 마이그레이션 V202610281610 과 동일 */
	public static final String USAGE_RECORD_LABEL = "하나케어 앱 사용 기록";
	/** 스텝8 발동 조건 항목 라벨 */
	public static final String TRIAL_AUTH_LABEL =
			"하나케어(본인/보호자) 앱 활성화 및 Trial(EMA, 첫 착용 가이드) 인증";

	private static final String AUTO = "AUTO";
	private static final int TRIAL_AUTH_STEP_NO = 8;
	private static final int USAGE_RECORD_STEP_NO = 9;

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyReconcileService serviceJourneyReconcileService;

	/** 스텝8 인증 항목이 방금 체크됐을 때 — 앱 코드가 이미 있으면 발동 */
	@Transactional
	public void onTrialAuthChecked(Long customerId, Long serviceJourneyId) {
		autoCheckIfEligible(customerId, serviceJourneyId);
	}

	/** 앱 코드가 방금 새로 발급됐을 때 — 스텝8 인증이 이미 체크돼 있으면 발동. 활성 여정이 없으면 아무것도 하지 않는다 */
	@Transactional
	public void onAppCodeIssued(Long customerId) {
		ServiceJourneyDto head = serviceJourneyMapper.selectLatestActiveJourneyByCustomer(customerId);
		if (head == null) {
			return;
		}
		autoCheckIfEligible(customerId, head.getServiceJourneyId());
	}

	private void autoCheckIfEligible(Long customerId, Long serviceJourneyId) {
		List<ServiceJourneyItemReconcileRow> rows =
				serviceJourneyMapper.selectJourneyStepItemsForReconcile(serviceJourneyId);
		if (!isTrialAuthChecked(rows)) {
			return;
		}
		Integer appCode = serviceJourneyMapper.existsMoAppCodeForCustomer(customerId);
		if (appCode == null || appCode <= 0) {
			return;
		}
		ServiceJourneyItemReconcileRow usageRecord = findRow(rows, USAGE_RECORD_STEP_NO, USAGE_RECORD_LABEL);
		if (usageRecord == null || Boolean.TRUE.equals(usageRecord.getIsChecked())) {
			return;
		}
		serviceJourneyMapper.updateJourneyStepItemChecked(
				usageRecord.getJourneyStepItemId(), true, AUTO);
		serviceJourneyReconcileService.reconcileJourney(customerId, serviceJourneyId);
	}

	private static boolean isTrialAuthChecked(List<ServiceJourneyItemReconcileRow> rows) {
		ServiceJourneyItemReconcileRow trialAuth =
				findRow(rows, TRIAL_AUTH_STEP_NO, TRIAL_AUTH_LABEL);
		return trialAuth != null && Boolean.TRUE.equals(trialAuth.getIsChecked());
	}

	private static ServiceJourneyItemReconcileRow findRow(
			List<ServiceJourneyItemReconcileRow> rows, int stepNo, String itemLabel) {
		return rows.stream()
				.filter(r -> r.getStepNo() != null && r.getStepNo() == stepNo)
				.filter(r -> itemLabel.equals(r.getItemLabel()))
				.findFirst()
				.orElse(null);
	}
}
