package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfileGetResponse;
import com.hanahearing.customer.dto.kaphab.benefitprofile.CustomerKAphabBenefitProfilePutRequest;
import com.hanahearing.customer.service.kaphab.CustomerKAphabBenefitProfileService;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** K-APHAB 24문항 부록(스텝2) API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/customer")
@Tag(name = "K-APHAB benefit profile", description = "스텝2 K-APHAB 24문항 부록·합본 PDF")
public class CustomerKAphabBenefitProfileController {

	private final CustomerKAphabBenefitProfileService benefitProfileService;

	@GetMapping("/{customerId}/k-aphab/benefit-profile")
	@Operation(summary = "K-APHAB 24문항 부록 조회")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<CustomerKAphabBenefitProfileGetResponse> getBenefitProfile(
			@PathVariable Long customerId, @AuthenticationPrincipal User user) {
		return DefaultRes.build(benefitProfileService.getBenefitProfile(customerId));
	}

	@PutMapping("/{customerId}/k-aphab/benefit-profile")
	@Operation(summary = "K-APHAB 24문항 부록 저장 (합본 PDF·reconcile)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<?> putBenefitProfile(
			@PathVariable Long customerId,
			@Valid @RequestBody CustomerKAphabBenefitProfilePutRequest request,
			@AuthenticationPrincipal User user) {
		CustomerKAphabBenefitProfileGetResponse res =
				benefitProfileService.putBenefitProfile(customerId, request);
		return DefaultRes.buildSaveMsg(res);
	}

	@GetMapping("/{customerId}/k-aphab/benefit-profile/pdf")
	@Operation(summary = "저장된 합본 PDF 다운로드")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<byte[]> getBenefitProfilePdf(
			@PathVariable Long customerId,
			@RequestParam(required = false) String layout,
			@AuthenticationPrincipal User user) {
		byte[] pdf = benefitProfileService.getBenefitProfilePdfBytesOrThrow(customerId, layout);
		String filename =
				URLEncoder.encode("K-APHAB_BenefitProfile_" + customerId + ".pdf", StandardCharsets.UTF_8)
						.replaceAll("\\+", "%20");
		return ResponseEntity.ok()
				.header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename*=UTF-8''" + filename)
				.contentType(MediaType.APPLICATION_PDF)
				.body(pdf);
	}

	@GetMapping("/{customerId}/k-aphab/benefit-profile/preview-print")
	@Operation(summary = "저장된 합본 PDF 미리보기 이미지(페이지별)")
	@PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
	public ResponseEntity<List<byte[]>> previewBenefitProfilePrint(
			@PathVariable Long customerId,
			@RequestParam(required = false) String layout,
			@AuthenticationPrincipal User user) {
		return ResponseEntity.ok(
				benefitProfileService.getBenefitProfilePreviewImagesOrThrow(customerId, layout));
	}
}
