package com.hanahearing.ema.admin.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.ema.admin.dto.request.EmaBranchRuleCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaBranchRuleUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaBranchRuleResponse;
import com.hanahearing.ema.admin.service.EmaBranchRuleAdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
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
@RequestMapping("/api/ema/admin")
@Tag(name = "EMA 분기 규칙 관리", description = "EMA 분기 규칙 CRUD API (관리자)")
public class EmaBranchRuleAdminController {

	private final EmaBranchRuleAdminService emaBranchRuleAdminService;

	@GetMapping("/questions/{questionId}/branch-rules")
	@Operation(summary = "EMA 분기 규칙 목록 조회", description = "질문 ID 기준 분기 규칙 목록. 기본 규칙 최상단, priority 오름차순 정렬")
	public ResponseEntity<List<EmaBranchRuleResponse>> getBranchRuleList(
			@PathVariable Long questionId) {
		return DefaultRes.build(emaBranchRuleAdminService.getBranchRuleList(questionId));
	}

	@PostMapping("/questions/{questionId}/branch-rules")
	@Operation(summary = "EMA 분기 규칙 등록", description = "기본 규칙은 질문당 1개만 가능. 비기본 규칙은 조건 타입/우선순위/조건 문항 필수")
	public ResponseEntity<EmaBranchRuleResponse> createBranchRule(
			@PathVariable Long questionId,
			@Valid @RequestBody EmaBranchRuleCreateRequest request) {
		return DefaultRes.buildCreateMsg(
				emaBranchRuleAdminService.createBranchRule(questionId, request));
	}

	@PutMapping("/branch-rules/{branchId}")
	@Operation(summary = "EMA 분기 규칙 수정", description = "기본 규칙으로 변경 시 중복 불가 (비활성화 체크박스 처리)")
	public ResponseEntity<EmaBranchRuleResponse> updateBranchRule(
			@PathVariable Long branchId,
			@Valid @RequestBody EmaBranchRuleUpdateRequest request) {
		return DefaultRes.buildUpdateMsg(
				emaBranchRuleAdminService.updateBranchRule(branchId, request));
	}

	@DeleteMapping("/branch-rules/{branchId}")
	@Operation(summary = "EMA 분기 규칙 삭제", description = "기본 규칙도 삭제 가능 (프론트엔드 경고 후 호출)")
	public ResponseEntity<Void> deleteBranchRule(
			@PathVariable Long branchId) {
		emaBranchRuleAdminService.deleteBranchRule(branchId);
		return DefaultRes.buildDeleteMsg();
	}
}
