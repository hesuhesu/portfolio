package com.hanahearing.customer.service.servicejourney.domain;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 서비스여정 스텝 진행/컨텍스트 전이 규칙 전담 */
@Component
@RequiredArgsConstructor
public class ServiceJourneyProgressDomainService {

	/** 2026-10 이후 journey_step.context_type 은 COMMON 고정 (SALE/EXPERIENCE 폐기) */
	private static final String CONTEXT_COMMON = "COMMON";
	private static final int STEP_NO_WEARING = 8;
	private static final int STEP_NO_RECORD_CONSULTING = 9;
	private static final int STEP_NO_WEARING_FIT = 10;
	private static final int STEP_NO_REAL_EAR_MEASUREMENT = 11;
	private static final int STEP_NO_LONG_TERM_CARE = 12;

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyStepPolicy stepPolicy;

	/** 스텝 번호 유효 범위(1~12) 검증 */
	public void validateStepNoRange(int stepNo) {
		if (!stepPolicy.isValidStepNo(stepNo)) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	/** 스텝 1~6 앵커 불필요, 스텝7은 체험·판매 중 하나, 스텝8+는 체험 필수 */
	public void requireExperienceAnchorForStep(ServiceJourneyDto head, int stepNo) {
		if (!stepPolicy.isStepAllowedByAnchors(stepNo, head.getExperienceId(), head.getSaleId())) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	/**
	 * 체크리스트 반영 결과(완료/미완료)에 따라 스텝·헤더 진행 상태 반영.
	 * 과거 스텝(7일 창·본부 언락) 재완료 시에는 current_step_no를 되돌리거나 앞으로 당기지 않는다.
	 */
	public void applyChecklistStepResult(
			Long customerId,
			Long serviceJourneyId,
			Long journeyStepId,
			int stepNo,
			int unchecked,
			Integer currentStepNo) {
		int effectiveCurrent = currentStepNo != null ? currentStepNo : stepNo;
		boolean isCurrentStep = stepNo == effectiveCurrent;
		if (unchecked == 0) {
			serviceJourneyMapper.updateJourneyStepForceCompleteReason(journeyStepId, null);
			LocalDateTime completedAt = LocalDateTime.now();
			serviceJourneyMapper.updateJourneyStepCompletedAt(journeyStepId, completedAt);
			// 재편집 완료 시 HQ 언락 해제 — 이후 스텝(4~6 등)은 그대로 유지
			serviceJourneyMapper.updateJourneyStepHqEditUnlockedAt(journeyStepId, null);
			if (isCurrentStep) {
				if (stepNo < stepPolicy.totalJourneySteps()) {
					serviceJourneyMapper.updateServiceJourneyCurrentStepNo(serviceJourneyId, stepNo + 1);
					serviceJourneyMapper.updateJourneyStepStartedAtIfNull(
							serviceJourneyId, stepNo + 1, completedAt);
				} else {
					serviceJourneyMapper.updateServiceJourneyHeaderCompletedAt(serviceJourneyId, completedAt);
				}
				if (stepNo == STEP_NO_WEARING) {
					seedPostWearingScheduledDates(customerId, serviceJourneyId, completedAt);
				}
			}
			return;
		}

		serviceJourneyMapper.updateJourneyStepForceCompleteReason(journeyStepId, null);
		// 과거 스텝 재수정 중 체크 해제: completed_at 유지 → 7일 창(WITHIN_WINDOW) 유지
		// (클리어하면 editMode가 LOCKED_NEED_ROLLBACK으로 떨어져 본부 롤백 UI로 전환됨)
		if (isCurrentStep) {
			serviceJourneyMapper.updateJourneyStepCompletedAt(journeyStepId, null);
			if (stepNo == stepPolicy.totalJourneySteps()) {
				serviceJourneyMapper.updateServiceJourneyHeaderCompletedAt(serviceJourneyId, null);
			}
		}
	}

	/** 강제완료 사유 저장 후 스텝을 다음으로 전진(현재 스텝일 때만) */
	public void applyForceComplete(
			Long customerId,
			Long serviceJourneyId,
			Long journeyStepId,
			int stepNo,
			String reason,
			Integer currentStepNo) {
		int effectiveCurrent = currentStepNo != null ? currentStepNo : stepNo;
		boolean isCurrentStep = stepNo == effectiveCurrent;
		LocalDateTime now = LocalDateTime.now();
		serviceJourneyMapper.updateJourneyStepForceCompleteReason(journeyStepId, reason);
		serviceJourneyMapper.updateJourneyStepCompletedAt(journeyStepId, now);
		serviceJourneyMapper.updateJourneyStepHqEditUnlockedAt(journeyStepId, null);
		if (!isCurrentStep) {
			return;
		}
		if (stepNo < stepPolicy.totalJourneySteps()) {
			serviceJourneyMapper.updateServiceJourneyCurrentStepNo(serviceJourneyId, stepNo + 1);
			serviceJourneyMapper.updateServiceJourneyHeaderCompletedAt(serviceJourneyId, null);
			serviceJourneyMapper.updateJourneyStepStartedAtIfNull(serviceJourneyId, stepNo + 1, now);
		} else {
			serviceJourneyMapper.updateServiceJourneyHeaderCompletedAt(serviceJourneyId, now);
		}
		if (stepNo == STEP_NO_WEARING) {
			seedPostWearingScheduledDates(customerId, serviceJourneyId, now);
		}
	}

	/** 완료 스텝 스냅샷을 기준으로 현재 진행 스텝과 헤더 완료 여부 재계산 */
	public void rebuildJourneyProgress(Long serviceJourneyId, Long saleId, Long experienceId) {
		List<ServiceJourneyStepDto> steps = serviceJourneyMapper.selectJourneySteps(serviceJourneyId);
		int currentStepNo = stepPolicy.totalJourneySteps();
		boolean allCompleted = true;
		for (ServiceJourneyStepDto step : steps) {
			if (step.getCompletedAt() == null) {
				currentStepNo = step.getStepNo() != null ? step.getStepNo() : 1;
				allCompleted = false;
				break;
			}
		}
		if (allCompleted) {
			serviceJourneyMapper.updateServiceJourneyCurrentStepNo(
					serviceJourneyId, stepPolicy.totalJourneySteps());
			serviceJourneyMapper.updateServiceJourneyHeaderCompletedAt(serviceJourneyId, LocalDateTime.now());
			return;
		}

		serviceJourneyMapper.updateServiceJourneyCurrentStepNo(serviceJourneyId, currentStepNo);
		serviceJourneyMapper.updateServiceJourneyHeaderCompletedAt(serviceJourneyId, null);
		serviceJourneyMapper.updateJourneyStepStartedAtIfNull(
				serviceJourneyId, currentStepNo, LocalDateTime.now());

		// 앵커 변경 직후 현재 스텝 컨텍스트를 정책대로 정렬
		Map<Integer, ServiceJourneyStepDto> stepByNo = new LinkedHashMap<>();
		for (ServiceJourneyStepDto step : steps) {
			if (step.getStepNo() != null) {
				stepByNo.put(step.getStepNo(), step);
			}
		}
		ServiceJourneyStepDto current = stepByNo.get(currentStepNo);
		if (current != null) {
			serviceJourneyMapper.updateJourneyStepSnapshot(
					current.getJourneyStepId(),
					resolveContextTypeForStep(currentStepNo, saleId, experienceId),
					resolveContextIdForStep(currentStepNo, saleId, experienceId),
					current.getScheduledDate(),
					current.getStepMemo(),
					current.getForceCompleteReason(),
					current.getStartedAt(),
					current.getCompletedAt());
		}
	}

	/** 스텝 context_type — 전 스텝 COMMON 고정 */
	public String resolveContextTypeForStep(int stepNo, Long saleId, Long experienceId) {
		return CONTEXT_COMMON;
	}

	/** 스텝 context_id — COMMON 정책상 미사용(NULL). 자동체크는 고객 단위 existsAny */
	public Long resolveContextIdForStep(int stepNo, Long saleId, Long experienceId) {
		return null;
	}

	/**
	 * 착용(스텝8) 완료 직후 기록상담(+1개월)·착용검사(+2개월)·실이측정(+3개월)·정기관리(+6개월) 예정일 시드.
	 * — applyChecklistStepResult / applyForceComplete 경로에서만 호출됨
	 */
	private void seedPostWearingScheduledDates(
			Long customerId, Long serviceJourneyId, LocalDateTime wearingCompletedAt) {
		seedScheduledDateMonthsAfterWearing(
				customerId, serviceJourneyId, wearingCompletedAt, STEP_NO_RECORD_CONSULTING, 1);
		seedScheduledDateMonthsAfterWearing(
				customerId, serviceJourneyId, wearingCompletedAt, STEP_NO_WEARING_FIT, 2);
		seedScheduledDateMonthsAfterWearing(
				customerId, serviceJourneyId, wearingCompletedAt, STEP_NO_REAL_EAR_MEASUREMENT, 3);
		seedScheduledDateMonthsAfterWearing(
				customerId, serviceJourneyId, wearingCompletedAt, STEP_NO_LONG_TERM_CARE, 6);
	}

	/** 착용 완료일 기준으로 대상 스텝의 예정일을 N개월 뒤로 설정 */
	private void seedScheduledDateMonthsAfterWearing(
			Long customerId,
			Long serviceJourneyId,
			LocalDateTime wearingCompletedAt,
			int targetStepNo,
			long months) {
		if (wearingCompletedAt == null) {
			return;
		}
		ServiceJourneyStepDto step =
				serviceJourneyMapper.selectJourneyStepForActiveJourney(
						customerId, serviceJourneyId, targetStepNo);
		if (step == null || step.getJourneyStepId() == null) {
			return;
		}
		serviceJourneyMapper.updateJourneyStepScheduledDate(
				step.getJourneyStepId(), wearingCompletedAt.toLocalDate().plusMonths(months));
	}
}
