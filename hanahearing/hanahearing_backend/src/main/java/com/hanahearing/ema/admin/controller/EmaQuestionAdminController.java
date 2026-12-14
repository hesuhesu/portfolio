package com.hanahearing.ema.admin.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.ema.admin.dto.request.EmaQuestionCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionListRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionToggleActiveRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaQuestionDetailResponse;
import com.hanahearing.ema.admin.dto.response.EmaQuestionListResponse;
import com.hanahearing.ema.admin.dto.response.EmaQuestionResponse;
import com.hanahearing.ema.admin.service.EmaQuestionAdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/ema/admin/questions")
@Tag(name = "EMA 질문 관리", description = "EMA 질문 CRUD API (관리자)")
public class EmaQuestionAdminController {

	private final EmaQuestionAdminService emaQuestionAdminService;

	@GetMapping
	@Operation(summary = "EMA 질문 목록 조회", description = "검색어(keyword) 및 시작질문 필터(isStartOnly) 지원, 페이지네이션")
	public ResponseEntity<EmaQuestionListResponse> getQuestionList(
			@ParameterObject EmaQuestionListRequest request) {
		return DefaultRes.build(emaQuestionAdminService.getQuestionList(request));
	}

	@GetMapping("/{id}")
	@Operation(summary = "EMA 질문 상세 조회", description = "질문 ID로 단건 조회")
	public ResponseEntity<EmaQuestionDetailResponse> getQuestionDetail(
			@PathVariable Long id) {
		return DefaultRes.build(emaQuestionAdminService.getQuestionDetail(id));
	}

	@PostMapping
	@Operation(summary = "EMA 질문 등록", description = "code 필수 + 유일, text 필수, is_start=true면 기존 시작질문 자동 해제")
	public ResponseEntity<EmaQuestionDetailResponse> createQuestion(
			@Valid @RequestBody EmaQuestionCreateRequest request) {
		return DefaultRes.buildCreateMsg(
				emaQuestionAdminService.createQuestion(request));
	}

	@PutMapping("/{id}")
	@Operation(summary = "EMA 질문 수정", description = "code 변경 불가, text 필수, is_start 토글 시 기존 자동 해제")
	public ResponseEntity<EmaQuestionDetailResponse> updateQuestion(
			@PathVariable Long id,
			@Valid @RequestBody EmaQuestionUpdateRequest request) {
		return DefaultRes.buildUpdateMsg(
				emaQuestionAdminService.updateQuestion(id, request));
	}

	@PatchMapping("/{id}/active")
	@Operation(summary = "EMA 질문 활성/비활성 전환", description = "분기 참조 질문 및 시작 질문은 비활성 불가")
	public ResponseEntity<EmaQuestionResponse> toggleActive(
			@PathVariable Long id,
			@Valid @RequestBody EmaQuestionToggleActiveRequest request) {
		return DefaultRes.buildUpdateMsg(
				emaQuestionAdminService.toggleActive(id, request));
	}
}
