package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.kioiha.CustomerKIoiHaGetResponse;
import com.hanahearing.customer.dto.kioiha.CustomerKIoiHaPutRequest;
import com.hanahearing.customer.service.kioiha.CustomerKIoiHaService;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** K-IOI-HA (스텝12) API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
@Tag(name = "K-IOI-HA", description = "스텝12 K-IOI-HA 설문·PDF")
public class CustomerKIoiHaController {

	private final CustomerKIoiHaService customerKIoiHaService;

	@GetMapping("/{customerId}/k-ioi-ha")
	@Operation(summary = "K-IOI-HA 조회")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<CustomerKIoiHaGetResponse> getForm(
			@PathVariable Long customerId, @AuthenticationPrincipal User user) {
		CustomerKIoiHaGetResponse res = customerKIoiHaService.getForm(customerId);
		return DefaultRes.build(res);
	}

	@PutMapping("/{customerId}/k-ioi-ha")
	@Operation(summary = "K-IOI-HA 저장 (PDF 재생성·reconcile)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> putForm(
			@PathVariable Long customerId,
			@Valid @RequestBody CustomerKIoiHaPutRequest request,
			@AuthenticationPrincipal User user) {
		CustomerKIoiHaGetResponse res = customerKIoiHaService.putForm(customerId, request);
		return DefaultRes.buildSaveMsg(res);
	}

	@GetMapping("/{customerId}/k-ioi-ha/pdf")
	@Operation(summary = "저장된 K-IOI-HA PDF 다운로드 (재생성 없음)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<byte[]> getFormPdf(
			@PathVariable Long customerId, @AuthenticationPrincipal User user) {
		byte[] pdf = customerKIoiHaService.getStoredPdfOrThrow(customerId);
		String filename =
				URLEncoder.encode("K-IOI-HA_STEP12_" + customerId + ".pdf", StandardCharsets.UTF_8)
						.replaceAll("\\+", "%20");
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
				.contentType(MediaType.APPLICATION_PDF)
				.body(pdf);
	}
}
