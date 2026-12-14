package com.hanahearing.ema.admin.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.common.PaginationReq;
import com.hanahearing.ema.admin.dto.request.EmaQuestionItemCreateRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionItemToggleActiveRequest;
import com.hanahearing.ema.admin.dto.request.EmaQuestionItemUpdateRequest;
import com.hanahearing.ema.admin.dto.response.EmaQuestionItemListResponse;
import com.hanahearing.ema.admin.dto.response.EmaQuestionItemResponse;
import com.hanahearing.ema.admin.service.EmaQuestionItemAdminService;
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
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@Tag(name = "EMA 문항 관리", description = "EMA 문항(Item) CRUD API (관리자)")
public class EmaQuestionItemAdminController {

	private final EmaQuestionItemAdminService emaQuestionItemAdminService;

	@GetMapping("/api/ema/admin/questions/{questionId}/items")
	@Operation(summary = "EMA 문항 목록 조회", description = "특정 질문에 속한 문항 목록, 페이지네이션")
	public ResponseEntity<EmaQuestionItemListResponse> getItemList(
			@PathVariable Long questionId,
			@ParameterObject PaginationReq pagination) {
		return DefaultRes.build(emaQuestionItemAdminService.getItemList(questionId, pagination));
	}

	@GetMapping("/api/ema/admin/items/{id}")
	@Operation(summary = "EMA 문항 상세 조회", description = "문항 ID로 단건 조회")
	public ResponseEntity<EmaQuestionItemResponse> getItemDetail(
			@PathVariable Long id) {
		return DefaultRes.build(emaQuestionItemAdminService.getItemDetail(id));
	}

	@PostMapping("/api/ema/admin/questions/{questionId}/items")
	@Operation(summary = "EMA 문항 등록", description = "특정 질문 아래에 새 문항을 생성")
	public ResponseEntity<EmaQuestionItemResponse> createItem(
			@PathVariable Long questionId,
			@Valid @RequestBody EmaQuestionItemCreateRequest request) {
		return DefaultRes.buildCreateMsg(
				emaQuestionItemAdminService.createItem(questionId, request));
	}

	@PutMapping("/api/ema/admin/items/{id}")
	@Operation(summary = "EMA 문항 수정", description = "문항 텍스트 및 척도 값 수정")
	public ResponseEntity<EmaQuestionItemResponse> updateItem(
			@PathVariable Long id,
			@Valid @RequestBody EmaQuestionItemUpdateRequest request) {
		return DefaultRes.buildUpdateMsg(
				emaQuestionItemAdminService.updateItem(id, request));
	}

	@PatchMapping("/api/ema/admin/items/{id}/active")
	@Operation(summary = "EMA 문항 활성/비활성 전환", description = "분기 조건에서 참조되는 문항은 비활성 불가")
	public ResponseEntity<EmaQuestionItemResponse> toggleActive(
			@PathVariable Long id,
			@Valid @RequestBody EmaQuestionItemToggleActiveRequest request) {
		return DefaultRes.buildUpdateMsg(
				emaQuestionItemAdminService.toggleActive(id, request));
	}
}
