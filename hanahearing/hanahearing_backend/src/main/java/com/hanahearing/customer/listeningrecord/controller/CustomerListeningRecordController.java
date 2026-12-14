package com.hanahearing.customer.listeningrecord.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.listeningrecord.dto.request.GetCustomerListeningRecordRequest;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordListResponse;
import com.hanahearing.customer.listeningrecord.dto.response.CustomerListeningRecordRoundDetailResponse;
import com.hanahearing.customer.listeningrecord.service.CustomerListeningRecordService;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 고객 청취기록(EMA) 직원 조회 API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
@Tag(name = "고객 청취기록", description = "고객 모바일 EMA 청취기록 조회")
public class CustomerListeningRecordController {

	private final CustomerListeningRecordService customerListeningRecordService;

	@GetMapping("/{customerId}/listening-records")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	@Operation(summary = "고객 청취기록 목록", description = "filter=ALL|MONTH|TODAY")
	public ResponseEntity<CustomerListeningRecordListResponse> getListeningRecords(
			@PathVariable Long customerId,
			GetCustomerListeningRecordRequest request,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(customerListeningRecordService.getListeningRecords(customerId, request));
	}

	@GetMapping("/{customerId}/listening-records/round/{emaRoundId}")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	@Operation(summary = "고객 청취기록 회차 상세", description = "완료 회차 설문·자유기술 요약")
	public ResponseEntity<CustomerListeningRecordRoundDetailResponse> getRoundDetail(
			@PathVariable Long customerId,
			@PathVariable Long emaRoundId,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(customerListeningRecordService.getRoundDetail(customerId, emaRoundId));
	}
}
