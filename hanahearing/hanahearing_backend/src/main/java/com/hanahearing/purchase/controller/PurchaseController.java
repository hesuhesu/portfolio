package com.hanahearing.purchase.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.purchase.dto.PurchaseDetailResponse;
import com.hanahearing.purchase.dto.PurchaseRequest;
import com.hanahearing.purchase.dto.PurchaseResponse;
import com.hanahearing.purchase.service.PurchaseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.time.LocalDate;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/purchase")
@Tag(name = "매입관리", description = "Purchase Management API")
public class PurchaseController {

	private final PurchaseService purchaseService;

	@Operation(summary = "매입 등록")
	@PostMapping
	public ResponseEntity<Long> save(@RequestBody PurchaseRequest request) {
		return DefaultRes.build(purchaseService.savePurchase(request));
	}

	@Operation(summary = "매입 단건 조회")
	@GetMapping("/{purchaseId}")
	public ResponseEntity<PurchaseDetailResponse> getPurchaseInfoById(@PathVariable Long purchaseId) {
		return DefaultRes.build(purchaseService.findPurchaseById(purchaseId));
	}


	@Operation(summary = "매입 수정")
	@PutMapping("/{purchaseId}")
	public ResponseEntity<Long> update(@PathVariable Long purchaseId,
			@RequestBody PurchaseRequest request) {
		return DefaultRes.build(purchaseService.updatePurchase(purchaseId, request));
	}

	@Operation(summary = "매입 삭제")
	@PutMapping
	public ResponseEntity<Long> updateAsDeleted(@RequestParam Long purchaseId) {
		return DefaultRes.build(purchaseService.deletePurchase(purchaseId));
	}

	@Operation(summary = "매입 필터 조회")
	@GetMapping("/filtered")
	public ResponseEntity<PurchaseResponse> findFiltered(
			@RequestParam Integer franchiseId,
			@Parameter(
					description = """
							매입 종류 코드 (정수값)<br>
							아무것도 없음 -> 전체 조회 <br>
							1: 인건비<br>
							2: 임대료<br>
							3: 운영비<br>
							4: 기기 및 장비<br>
							5: 마케팅 및 광고비<br>
							6: 통신비<br>
							7: 기타<br>
							8: 세금 및 보험
							""",
					example = "1"
			)
			@RequestParam(required = false) Integer purchaseType,
			@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDate start,
			@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDate end,
			@RequestParam(value = "page", required = false) Integer page,
			@RequestParam(value = "size", required = false) Integer size,
			@RequestParam(value = "hearingAidInclude", required = false) Boolean hearingAidInclude,
			@RequestParam(value = "hearingAidExclude", required = false) Boolean hearingAidExclude,
			@RequestParam(value = "sortBy", required = false) String sortBy,
			@RequestParam(value = "sortDir", required = false) String sortDir
	) {

		int safePage = (page == null || page <= 0) ? 1 : page;
		int safeSize = (size == null || size <= 0) ? 10 : size;
		int offset = (safePage - 1) * safeSize;
		return DefaultRes.build(
				purchaseService.findFiltered(franchiseId, purchaseType, start, end, safeSize, offset,
						hearingAidInclude, hearingAidExclude, sortBy, sortDir));
	}
}
