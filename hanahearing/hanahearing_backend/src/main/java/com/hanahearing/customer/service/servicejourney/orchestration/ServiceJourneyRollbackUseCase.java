package com.hanahearing.customer.service.servicejourney.orchestration;

import static com.hanahearing.exception.handler.UserExceptionHandler.validateUserOfHQRole;

import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackRequestCreateRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackRequestRow;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackReviewRequest;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.customer.mapper.ServiceJourneyRollbackMapper;
import com.hanahearing.customer.service.servicejourney.domain.ServiceJourneyStepEditPolicy;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 여정 스텝 롤백 요청(가맹) / 승인·거절(본부).
 * 승인 시 해당 스텝만 hq_edit_unlocked_at 설정 — 이후 스텝은 삭제·일괄 해제하지 않음.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyRollbackUseCase {

	/** FE sortBy → SQL (화이트리스트). customer는 표시용 라벨과 동일하게 name/alias 기준 */
	private static final Map<String, String> ROLLBACK_LIST_SORT = Map.of(
			"franchiseName", ListSortUtils.text("f.center_name"),
			"customer", ListSortUtils.text("COALESCE(NULLIF(TRIM(c.alias), ''), c.name)"),
			"stepNo", "r.step_no",
			"currentStepNo", "sj.current_step_no",
			"requestedByName", ListSortUtils.text("ru.name"),
			"requestReason", ListSortUtils.text("r.request_reason"),
			"requestedAt", "r.requested_at",
			"status", "r.status");

	private final ServiceJourneyHeadResolver serviceJourneyHeadResolver;
	private final ServiceJourneyMapper serviceJourneyMapper;
	private final ServiceJourneyRollbackMapper rollbackMapper;
	private final ServiceJourneyStepEditPolicy stepEditPolicy;

	@Transactional
	public void createRollbackRequest(
			Long customerId, Long userId, int stepNo, ServiceJourneyRollbackRequestCreateRequest request) {
		ServiceJourneyDto head = serviceJourneyHeadResolver.resolveActiveJourneyHead(customerId);
		ServiceJourneyStepDto step =
				serviceJourneyMapper.selectJourneyStepForActiveJourney(
						customerId, head.getServiceJourneyId(), stepNo);
		if (step == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
		}
		boolean journeyComplete = head.getCompletedAt() != null;
		ServiceJourneyStepEditPolicy.EditMode mode =
				stepEditPolicy.resolveEditMode(stepNo, head.getCurrentStepNo(), step, journeyComplete);
		if (mode != ServiceJourneyStepEditPolicy.EditMode.LOCKED_NEED_ROLLBACK) {
			throw new CommonException(ExceptionCode.SERVICE_JOURNEY_ROLLBACK_NOT_ALLOWED);
		}
		if (serviceJourneyMapper.countPendingRollbackByJourneyStepId(step.getJourneyStepId()) > 0) {
			throw new CommonException(ExceptionCode.SERVICE_JOURNEY_ROLLBACK_ALREADY_PENDING);
		}
		Long franchiseId = rollbackMapper.selectCustomerFranchiseId(customerId);
		String reason =
				request != null && request.getRequestReason() != null
						? request.getRequestReason().trim()
						: "";
		if (reason.isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		if (reason.length() > 1000) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		rollbackMapper.insertRollbackRequest(
				head.getServiceJourneyId(),
				step.getJourneyStepId(),
				customerId,
				franchiseId,
				stepNo,
				reason,
				userId);
		log.info(
				"service_journey rollback requested customerId={} stepNo={} journeyStepId={} by={}",
				customerId,
				stepNo,
				step.getJourneyStepId(),
				userId);
	}

	@Transactional(readOnly = true)
	public Map<String, Object> listForHq(
			User user,
			String status,
			Long franchiseId,
			String customerKeyword,
			int pageNo,
			int limit,
			String sortBy,
			String sortDir) {
		validateUserOfHQRole(user);
		int safeLimit = Math.min(Math.max(limit, 1), 100);
		int safePage = Math.max(pageNo, 0);
		int offset = safePage * safeLimit;
		// status 미지정 시 전체(고객명·별칭 검색용). 명시 시만 필터.
		String statusFilter =
				(status == null || status.isBlank()) ? null : status.trim().toUpperCase();
		String keyword =
				customerKeyword == null || customerKeyword.isBlank()
						? null
						: customerKeyword.trim();
		String orderBy = ListSortUtils.resolveOrderBy(
				sortBy, sortDir, ROLLBACK_LIST_SORT, "r.requested_at DESC");
		List<ServiceJourneyRollbackRequestRow> content =
				rollbackMapper.selectList(
						statusFilter, franchiseId, keyword, orderBy, safeLimit, offset);
		int total = rollbackMapper.countList(statusFilter, franchiseId, keyword);
		Map<String, Object> result = new HashMap<>();
		result.put("content", content);
		result.put("totalElements", total);
		result.put("pageNo", safePage);
		result.put("limit", safeLimit);
		return result;
	}

	@Transactional
	public ServiceJourneyRollbackRequestRow review(
			User user, Long rollbackRequestId, ServiceJourneyRollbackReviewRequest request) {
		validateUserOfHQRole(user);
		if (request == null || request.getStatus() == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		String status = request.getStatus().trim().toUpperCase();
		if (!"APPROVED".equals(status) && !"REJECTED".equals(status)) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		ServiceJourneyRollbackRequestRow existing = rollbackMapper.selectById(rollbackRequestId);
		if (existing == null) {
			throw new CommonException(ExceptionCode.SERVICE_JOURNEY_ROLLBACK_NOT_FOUND);
		}
		if (!"PENDING".equals(existing.getStatus())) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		int updated =
				rollbackMapper.updateReview(
						rollbackRequestId, status, user.getUserId().longValue(), request.getReviewMemo());
		if (updated != 1) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		if ("APPROVED".equals(status)) {
			// 해당 스텝만 언락 — 4~6 등 이후 스텝 completed_at / current_step_no 유지
			serviceJourneyMapper.updateJourneyStepHqEditUnlockedAt(
					existing.getJourneyStepId(), LocalDateTime.now());
			log.info(
					"service_journey rollback APPROVED id={} stepNo={} journeyStepId={} by={}",
					rollbackRequestId,
					existing.getStepNo(),
					existing.getJourneyStepId(),
					user.getUserId());
		}
		return rollbackMapper.selectById(rollbackRequestId);
	}
}
