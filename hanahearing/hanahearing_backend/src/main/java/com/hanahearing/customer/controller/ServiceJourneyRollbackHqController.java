package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackRequestRow;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyRollbackReviewRequest;
import com.hanahearing.customer.service.servicejourney.orchestration.ServiceJourneyRollbackUseCase;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** 본부 — 서비스 여정 스텝 롤백 요청 목록·승인/거절 */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/hq/service-journey-rollback")
@Tag(name = "본부 여정 롤백", description = "가맹 여정 스텝 롤백 요청 처리")
public class ServiceJourneyRollbackHqController {

	private final ServiceJourneyRollbackUseCase rollbackUseCase;

	@GetMapping
	@Operation(summary = "여정 롤백 요청 목록")
	public ResponseEntity<Map<String, Object>> list(
			@AuthenticationPrincipal User user,
			@RequestParam(required = false) String status,
			@RequestParam(required = false) Long franchiseId,
			@RequestParam(required = false) String customerKeyword,
			@RequestParam(defaultValue = "0") int pageNo,
			@RequestParam(defaultValue = "20") int limit,
			@RequestParam(required = false) String sortBy,
			@RequestParam(required = false) String sortDir) {
		return DefaultRes.build(
				rollbackUseCase.listForHq(
						user,
						status,
						franchiseId,
						customerKeyword,
						pageNo,
						limit,
						sortBy,
						sortDir));
	}

	@PostMapping("/{rollbackRequestId}/review")
	@Operation(summary = "여정 롤백 승인/거절")
	public ResponseEntity<ServiceJourneyRollbackRequestRow> review(
			@AuthenticationPrincipal User user,
			@PathVariable Long rollbackRequestId,
			@RequestBody ServiceJourneyRollbackReviewRequest request) {
		return DefaultRes.build(rollbackUseCase.review(user, rollbackRequestId, request));
	}
}
