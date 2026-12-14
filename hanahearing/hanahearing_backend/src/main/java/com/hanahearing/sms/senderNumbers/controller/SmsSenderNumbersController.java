package com.hanahearing.sms.senderNumbers.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.sms.senderNumbers.dto.request.CreateSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.DeleteSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.FindSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.UpdateSenderNumbersReq;
import com.hanahearing.sms.senderNumbers.dto.request.UpdateSenderNumbersStatusReq;
import com.hanahearing.sms.senderNumbers.dto.response.FindSenderNumbersRes;
import com.hanahearing.sms.senderNumbers.dto.response.GetSenderNumbersRes;
import com.hanahearing.sms.senderNumbers.service.SmsSenderNumbersService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sms/sender-numbers")
@Tag(name = "sms 발신번호 관리 컨트롤러", description = "")
public class SmsSenderNumbersController {

	private final SmsSenderNumbersService smsService;

	@PostMapping("list/{franchiseId}/{smsType}")
	@Operation(summary = "sms 발신번호 목록 조회", description = "")
	public ResponseEntity<FindSenderNumbersRes> findSenderNumbersList(
			@AuthenticationPrincipal User user, @PathVariable(value = "franchiseId") Integer franchiseId,
			@PathVariable(value = "smsType") String smsType,
			@RequestBody @Valid FindSenderNumbersReq req) {
		return DefaultRes.build(smsService.findSenderNumbersList(req));
	}

	@GetMapping("{franchiseId}/{senderNumbersId}")
	@Operation(summary = "sms 발신번호 상세 조회", description = "")
	public ResponseEntity<GetSenderNumbersRes> getSenderNumbers(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@PathVariable(value = "senderNumbersId") Integer senderNumbersId) {
		return DefaultRes.build(smsService.getSenderNumbers(senderNumbersId));
	}

	@PostMapping("{franchiseId}/{smsType}")
	@Operation(summary = "sms 발신번호 생성", description = "")
	public ResponseEntity<Integer> createSenderNumbers(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@PathVariable(value = "smsType") String smsType,
			@RequestBody @Valid CreateSenderNumbersReq req) {
		return DefaultRes.build(smsService.createSenderNumbers(franchiseId, req));
	}

	@PutMapping("{franchiseId}/{senderNumbersId}")
	@Operation(summary = "sms 발신번호 수정하기", description = "")
	public ResponseEntity<?> updateSenderNumbers(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@PathVariable(value = "senderNumbersId") Integer senderNumbersId,
			@RequestBody @Valid UpdateSenderNumbersReq req) {
		smsService.updateSenderNumbers(senderNumbersId, req);
		return DefaultRes.buildUpdateMsg();
	}

	@PutMapping("default/{franchiseId}")
	@Operation(summary = "가맹점 sms 대표번호 수정하기", description = "")
	public ResponseEntity<?> updateDefaultSenderNumbers(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@RequestBody @Valid UpdateSenderNumbersStatusReq req) {

		smsService.updateDefaultSenderNumbers(req);
		return DefaultRes.buildUpdateMsg();
	}

	@DeleteMapping("{franchiseId}")
	@Operation(summary = "선택한 sms 발신번호 삭제하기", description = "")
	public ResponseEntity<?> deleteSenderNumbers(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@RequestBody @Valid DeleteSenderNumbersReq req) {
		smsService.deleteSenderNumbersList(req);
		return DefaultRes.buildDeleteMsg();
	}
}
