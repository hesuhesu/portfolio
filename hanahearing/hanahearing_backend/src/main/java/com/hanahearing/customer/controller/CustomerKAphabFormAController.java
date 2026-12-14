package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.kaphab.CustomerKAphabFormAGetResponse;
import com.hanahearing.customer.dto.kaphab.CustomerKAphabFormAPutRequest;
import com.hanahearing.customer.service.kaphab.CustomerKAphabFormAService;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.List;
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

/** K-APHAB Form A (스텝2) API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
@Tag(name = "K-APHAB Form A", description = "스텝2 K-APHAB 설문·PDF")
public class CustomerKAphabFormAController {

	private final CustomerKAphabFormAService customerKAphabFormAService;

	@GetMapping("/{customerId}/k-aphab/form-a")
	@Operation(summary = "K-APHAB Form A 조회")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<CustomerKAphabFormAGetResponse> getFormA(
			@PathVariable Long customerId, @AuthenticationPrincipal User user) {
		CustomerKAphabFormAGetResponse res = customerKAphabFormAService.getFormA(customerId);
		return DefaultRes.build(res);
	}

	@PutMapping("/{customerId}/k-aphab/form-a")
	@Operation(summary = "K-APHAB Form A 저장 (PDF 재생성·reconcile)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> putFormA(
			@PathVariable Long customerId,
			@Valid @RequestBody CustomerKAphabFormAPutRequest request,
			@AuthenticationPrincipal User user) {
		CustomerKAphabFormAGetResponse res = customerKAphabFormAService.putFormA(customerId, request);
		return DefaultRes.buildSaveMsg(res);
	}

	@GetMapping("/{customerId}/k-aphab/form-a/pdf")
	@Operation(summary = "저장된 Form A PDF 다운로드 (재생성 없음)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<byte[]> getFormAPdf(
			@PathVariable Long customerId, @AuthenticationPrincipal User user) {
		byte[] pdf = customerKAphabFormAService.getStoredPdfOrThrow(customerId);
		String filename =
				URLEncoder.encode("K-APHAB_FormA_" + customerId + ".pdf", StandardCharsets.UTF_8)
						.replaceAll("\\+", "%20");
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
				.contentType(MediaType.APPLICATION_PDF)
				.body(pdf);
	}

	@GetMapping("/{customerId}/k-aphab/form-a/preview-print")
	@Operation(summary = "저장된 Form A PDF 미리보기 이미지(페이지별)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<List<byte[]>> previewFormAPrint(
			@PathVariable Long customerId, @AuthenticationPrincipal User user) {
		List<byte[]> images = customerKAphabFormAService.getStoredPdfPreviewImagesOrThrow(customerId);
		return ResponseEntity.ok(images);
	}
}
