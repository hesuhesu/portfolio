package com.hanahearing.franchiseprintauthority.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.franchiseprintauthority.dto.request.EditFranchisePrintAuthorityReq;
import com.hanahearing.franchiseprintauthority.dto.response.GetFranchisePrintAuthorityRes;
import com.hanahearing.franchiseprintauthority.service.FranchisePrintAuthorityService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/franchise/pauth")
@Tag(name = "가맹점 인쇄 권한 관리", description = "가맹점 인쇄 권한 관리 API")
public class FranchisePrintAuthorityController {

	private final FranchisePrintAuthorityService franchisePrintAuthorityService;

	@GetMapping
	@Operation(summary = "가맹점 인쇄 권한 조회")
	public ResponseEntity<GetFranchisePrintAuthorityRes> getFranchisePrintAuthority(
			@RequestParam(value = "franchiseId") Long franchiseId) {
		return DefaultRes.build(franchisePrintAuthorityService.getFranchisePrintAuthority(franchiseId));
	}

	@PostMapping
	@Operation(summary = "가맹점 인쇄 권한 편집")
	public ResponseEntity editFranchisePrintAuthority(
			@RequestBody @Valid EditFranchisePrintAuthorityReq editFranchisePrintAuthorityReq) {
		return DefaultRes.build(null,
				franchisePrintAuthorityService.editFranchisePrintAuthority(editFranchisePrintAuthorityReq));
	}
}
