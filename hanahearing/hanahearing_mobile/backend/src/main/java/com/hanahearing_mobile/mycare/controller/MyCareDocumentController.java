package com.hanahearing_mobile.mycare.controller;

import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.mycare.dto.response.GetMyCareDocumentsResponse;
import com.hanahearing_mobile.mycare.service.MyCareDocumentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 마이케어 — 문서함 API */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/mycare")
@Tag(name = "마이케어", description = "문서함 API")
public class MyCareDocumentController {

	private final MyCareDocumentService myCareDocumentService;

	@GetMapping("/documents")
	@Operation(summary = "문서함 목록 — 홈 documentCount 와 동일 데이터 소스")
	public GetMyCareDocumentsResponse getDocuments(
			@AuthenticationPrincipal MobileAppPrincipal principal) {
		return myCareDocumentService.getDocuments(principal.getCode());
	}
}
