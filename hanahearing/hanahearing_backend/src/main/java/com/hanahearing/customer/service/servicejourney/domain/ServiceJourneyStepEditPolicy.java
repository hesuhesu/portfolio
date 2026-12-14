package com.hanahearing.customer.service.servicejourney.domain;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import org.springframework.stereotype.Component;

/**
 * 여정 스텝 수정 가능 여부 — 현재 스텝 / completed_at 기준 7일 창 / 본부 롤백 언락.
 * 이후 스텝(예: 3 롤백 시 4~6)은 각자 창·언락을 따르며 일괄 해제하지 않는다.
 */
@Component
public class ServiceJourneyStepEditPolicy {

	public static final int EDIT_WINDOW_DAYS = 7;

	public enum EditMode {
		/** 현재 진행 스텝 */
		CURRENT,
		/** 완료 후 7일 이내 재수정 */
		WITHIN_WINDOW,
		/** 본부 롤백 승인으로 언락 */
		HQ_UNLOCKED,
		/** 수정 불가 — 롤백 요청 대상 */
		LOCKED_NEED_ROLLBACK,
		/** 여정 완료·미래 스텝 등 */
		LOCKED
	}

	/** 체크리스트·강제완료 등 쓰기 허용 여부 */
	public boolean canMutateChecklist(
			int stepNo, Integer currentStepNo, ServiceJourneyStepDto step, boolean journeyComplete) {
		EditMode mode = resolveEditMode(stepNo, currentStepNo, step, journeyComplete);
		return mode == EditMode.CURRENT
				|| mode == EditMode.WITHIN_WINDOW
				|| mode == EditMode.HQ_UNLOCKED;
	}

	/** GET/UI용 모드. step.completedAt·hqEditUnlockedAt 기준. */
	public EditMode resolveEditMode(
			int stepNo, Integer currentStepNo, ServiceJourneyStepDto step, boolean journeyComplete) {
		if (journeyComplete) {
			if (step != null && step.getHqEditUnlockedAt() != null) {
				return EditMode.HQ_UNLOCKED;
			}
			if (isWithinEditWindow(step)) {
				return EditMode.WITHIN_WINDOW;
			}
			return EditMode.LOCKED_NEED_ROLLBACK;
		}
		int current = currentStepNo != null ? currentStepNo : 1;
		if (stepNo == current) {
			return EditMode.CURRENT;
		}
		if (stepNo > current) {
			return EditMode.LOCKED;
		}
		// 과거 스텝
		if (step != null && step.getHqEditUnlockedAt() != null) {
			return EditMode.HQ_UNLOCKED;
		}
		if (isWithinEditWindow(step)) {
			return EditMode.WITHIN_WINDOW;
		}
		return EditMode.LOCKED_NEED_ROLLBACK;
	}

	public boolean isWithinEditWindow(ServiceJourneyStepDto step) {
		if (step == null || step.getCompletedAt() == null) {
			return false;
		}
		LocalDateTime expiresAt = step.getCompletedAt().plusDays(EDIT_WINDOW_DAYS);
		return !LocalDateTime.now().isAfter(expiresAt);
	}

	public LocalDateTime editWindowExpiresAt(ServiceJourneyStepDto step) {
		if (step == null || step.getCompletedAt() == null) {
			return null;
		}
		return step.getCompletedAt().plusDays(EDIT_WINDOW_DAYS);
	}

	/** 창 만료까지 남은 일(음수면 만료). completedAt 없으면 null */
	public Long remainingEditDays(ServiceJourneyStepDto step) {
		LocalDateTime expires = editWindowExpiresAt(step);
		if (expires == null) {
			return null;
		}
		return ChronoUnit.DAYS.between(LocalDateTime.now(), expires);
	}
}
