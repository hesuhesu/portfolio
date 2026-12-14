package com.hanahearing.product.bulkupdate.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateCreateReq;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateListReq;
import com.hanahearing.product.bulkupdate.dto.request.ProductBulkUpdateUpdateReq;
import com.hanahearing.product.bulkupdate.dto.response.ProductBulkUpdateDetailRes;
import com.hanahearing.product.bulkupdate.dto.response.ProductBulkUpdateListRes;
import com.hanahearing.product.bulkupdate.service.ProductBulkUpdateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 상품 가격·프로모션 일괄적용 API (본부 전용) */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/product/bulk-update")
@PreAuthorize("@authValidator.validateIsAdmin(#user)")
@Tag(name = "상품 일괄적용", description = "상품 가격·프로모션 일괄적용 작업 CRUD")
public class ProductBulkUpdateController {

	private final ProductBulkUpdateService productBulkUpdateService;

	@GetMapping
	@Operation(summary = "일괄적용 작업 목록 조회")
	public ResponseEntity<ProductBulkUpdateListRes> findProductBulkUpdateList(
			@AuthenticationPrincipal User user,
			@ParameterObject @Valid ProductBulkUpdateListReq req
	) {
		return DefaultRes.build(productBulkUpdateService.findProductBulkUpdateList(req));
	}

	@GetMapping("/{productBulkUpdateId}")
	@Operation(summary = "일괄적용 작업 상세 조회")
	public ResponseEntity<ProductBulkUpdateDetailRes> getProductBulkUpdateDetail(
			@AuthenticationPrincipal User user,
			@PathVariable Long productBulkUpdateId
	) {
		return DefaultRes.build(productBulkUpdateService.getProductBulkUpdateDetail(productBulkUpdateId));
	}

	@PostMapping
	@Operation(summary = "일괄적용 작업 등록 (즉시/예약)")
	public ResponseEntity<Long> createProductBulkUpdate(
			@AuthenticationPrincipal User user,
			@RequestBody @Valid ProductBulkUpdateCreateReq req
	) {
		return DefaultRes.buildCreateMsg(productBulkUpdateService.createProductBulkUpdate(user, req));
	}

	@PutMapping("/{productBulkUpdateId}")
	@Operation(summary = "일괄적용 작업 수정 (PENDING 예약=전체, COMPLETED=설명만)")
	public ResponseEntity<?> updateProductBulkUpdate(
			@AuthenticationPrincipal User user,
			@PathVariable Long productBulkUpdateId,
			@RequestBody @Valid ProductBulkUpdateUpdateReq req
	) {
		productBulkUpdateService.updateProductBulkUpdate(productBulkUpdateId, req);
		return DefaultRes.buildUpdateMsg();
	}

	@DeleteMapping("/{productBulkUpdateId}")
	@Operation(summary = "일괄적용 작업 취소 (status=CANCELLED, 물리 삭제 없음)")
	public ResponseEntity<?> cancelProductBulkUpdate(
			@AuthenticationPrincipal User user,
			@PathVariable Long productBulkUpdateId
	) {
		productBulkUpdateService.cancelProductBulkUpdate(productBulkUpdateId);
		return DefaultRes.buildDeleteMsg();
	}

	@PostMapping("/{productBulkUpdateId}/execute")
	@Operation(summary = "일괄적용 작업 즉시 실행 (기존 PENDING 건, 헤더 신규 생성 없음)")
	public ResponseEntity<?> executeProductBulkUpdateNow(
			@AuthenticationPrincipal User user,
			@PathVariable Long productBulkUpdateId
	) {
		productBulkUpdateService.executeProductBulkUpdateNow(productBulkUpdateId);
		return DefaultRes.build(null, "즉시 적용되었습니다.");
	}
}
