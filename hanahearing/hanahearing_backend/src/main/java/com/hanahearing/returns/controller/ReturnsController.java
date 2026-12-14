package com.hanahearing.returns.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.returns.dto.model.ReturnsDetailItemData;
import com.hanahearing.returns.dto.request.GetReturnsReq;
import com.hanahearing.returns.dto.request.InsertReturnsReq;
import com.hanahearing.returns.dto.request.UpdateReturnsReq;
import com.hanahearing.returns.dto.response.GetReturnsDetailRes;
import com.hanahearing.returns.dto.response.GetReturnsRes;
import com.hanahearing.returns.service.ReturnsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/returns")
@Tag(name = "반품 컨트롤러", description = "")
public class ReturnsController {

	private final ReturnsService returnsService;

	@PostMapping
	@Operation(summary = "반품 등록")
	public ResponseEntity<Long> insertReturns(@AuthenticationPrincipal User user, @Valid @RequestBody
	InsertReturnsReq req) {
		return DefaultRes.buildCreateMsg(returnsService.insertReturns(user, req));
	}

	@GetMapping(value = "{id}")
	@Operation(summary = "반품 상세 조회")
	public ResponseEntity<GetReturnsDetailRes> getReturnsDetail(
			@PathVariable(name = "id") Long returnsId) {
		return DefaultRes.build(returnsService.getReturnsDetail(returnsId));
	}

	@GetMapping
	@Operation(summary = "반품 목록 조회")
	public ResponseEntity<GetReturnsRes> getReturns(GetReturnsReq req) {
		return DefaultRes.build(returnsService.getReturns(req));
	}

	@PutMapping("status")
	@Operation(summary = "반품 상태 수정")
	public ResponseEntity updateReturnsStatus(@AuthenticationPrincipal User user,
			@Valid @RequestBody UpdateReturnsReq req) {
		return DefaultRes.build(null, returnsService.updateReturnsStatus(user, req));
	}

	@GetMapping(value = "inventory/{id}")
	@Operation(summary = "반품 등록 시 재고 정보 조회")
	public ResponseEntity<ReturnsDetailItemData> getReturnsInventory(
			@PathVariable(name = "id") Long inventoryId) {
		return DefaultRes.build(returnsService.getReturnsInventory(inventoryId));
	}

}
