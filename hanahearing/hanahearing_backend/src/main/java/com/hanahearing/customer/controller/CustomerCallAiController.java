package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingDetailResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingListItemResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingRejectRequest;
import com.hanahearing.customer.service.callai.CallAiClassificationService;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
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

/** 고객 통화 AI pending review API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
@Tag(name = "고객 통화 AI 분류", description = "pending 조회/확정/거절")
public class CustomerCallAiController {

	private final CallAiClassificationService callAiClassificationService;

	@GetMapping("/call-ai/pending")
	@Operation(summary = "헤더 franchiseId 기준 pending 목록 조회")
	public ResponseEntity<List<PendingListItemResponse>> getPendingList(
			@RequestParam(required = false) Integer franchiseId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(callAiClassificationService.getPendingList(user, franchiseId));
	}

	@GetMapping("/call-ai/pending/{requestId}")
	@Operation(summary = "requestId 기준 pending 상세 조회")
	public ResponseEntity<PendingDetailResponse> getPendingDetailByRequestId(
			@PathVariable Long requestId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(callAiClassificationService.getPendingDetail(requestId, user));
	}

	@PostMapping("/call-ai/pending/{requestId}/confirm")
	@Operation(summary = "requestId 기준 pending 확정")
	public ResponseEntity<PendingConfirmResponse> confirmByRequestId(
			@PathVariable Long requestId,
			@RequestBody PendingConfirmRequest payload,
			@AuthenticationPrincipal User user) {
		return DefaultRes.buildSaveMsg(callAiClassificationService.confirm(requestId, payload, user));
	}

	@PostMapping("/call-ai/pending/{requestId}/reject")
	@Operation(summary = "requestId 기준 pending 거절")
	public ResponseEntity<?> rejectByRequestId(
			@PathVariable Long requestId,
			@RequestBody(required = false) PendingRejectRequest payload,
			@AuthenticationPrincipal User user) {
		callAiClassificationService.reject(requestId, payload, user);
		return DefaultRes.buildSaveMsg();
	}
}
