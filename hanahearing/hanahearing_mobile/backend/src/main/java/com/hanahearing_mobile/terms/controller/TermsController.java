package com.hanahearing_mobile.terms.controller;

import com.hanahearing_mobile.common.CommonResponse;
import com.hanahearing_mobile.terms.dto.response.TermsResponse;
import com.hanahearing_mobile.terms.service.TermsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 약관 조회 — 동의 화면에서 공용 terms 테이블 내용 표시 */
@RestController
@Profile("!test")
@RequiredArgsConstructor
@RequestMapping("/api/terms")
@Tag(name = "모바일 약관", description = "공용 terms 테이블 약관 조회")
public class TermsController {

	private final TermsService termsService;

	@GetMapping
	@Operation(summary = "약관 목록 조회", description = "공용 terms 테이블 전체 약관(제목·본문·버전·필수여부)")
	public ResponseEntity<CommonResponse<List<TermsResponse>>> getTerms() {
		return CommonResponse.success(termsService.findTerms());
	}
}
