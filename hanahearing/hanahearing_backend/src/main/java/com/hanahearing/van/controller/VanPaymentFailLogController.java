package com.hanahearing.van.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.van.dto.request.CreateVanPaymentFailLogRequest;
import com.hanahearing.van.service.VanPaymentFailLogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** VAN 결제 실패 로그 API (JWT 필수). */
@Tag(name = "VAN 결제 실패 로그")
@RestController
@RequestMapping("/api/van")
@RequiredArgsConstructor
public class VanPaymentFailLogController {

	private final VanPaymentFailLogService vanPaymentFailLogService;

	@PostMapping("/payment-fail-log")
	@Operation(summary = "VAN/결제 실패 로그 적재")
	public ResponseEntity<?> createPaymentFailLog(
			@AuthenticationPrincipal User user,
			@Valid @RequestBody CreateVanPaymentFailLogRequest req) {
		if (user != null && req.getUserId() == null) {
			req.setUserId(user.getUserId());
		}
		if (req.getLogSource() == null) {
			req.setLogSource("FE");
		}
		Long id = vanPaymentFailLogService.insert(req);
		return DefaultRes.build(id);
	}
}
