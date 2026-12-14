package com.hanahearing.inventory.controller;


import com.hanahearing.common.DefaultRes;
import com.hanahearing.common.utils.ExcelUtils;
import com.hanahearing.domain.User;
import com.hanahearing.inventory.controller.req.FindInventoryFilteredReq;
import com.hanahearing.inventory.dto.InventoryHistoryResponse;
import com.hanahearing.inventory.dto.InventoryResponse;
import com.hanahearing.inventory.dto.InventoryResponseData;
import com.hanahearing.inventory.dto.InventoryTransferRequest;
import com.hanahearing.inventory.dto.InventoryTransferResponse;
import com.hanahearing.inventory.dto.InventoryUpdateTypeRequest;
import com.hanahearing.inventory.service.InventoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.repository.query.Param;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/inventory")
@Tag(name = "재고 관리", description = "재고 관리 API")
public class InventoryController {

	private final InventoryService inventoryService;


	@GetMapping
	@Operation(summary = "재고 조회(필터, 페이지네이션)")
	public ResponseEntity<InventoryResponse> findInventoryFiltered(
            @ParameterObject FindInventoryFilteredReq request) {
		InventoryResponse result = inventoryService.findInventoryFiltered(request);
		return DefaultRes.build(result);
	}

	@GetMapping("/{inventoryId}/history")
	@Operation(summary = "재고 이력 조회")
	public ResponseEntity<InventoryHistoryResponse> findInventoryHistory(
			@PathVariable Long inventoryId,
			@RequestParam(value = "page", required = false) Integer page,
			@RequestParam(value = "size", required = false) Integer size,
			@RequestParam(value = "sortBy", required = false) String sortBy,
			@RequestParam(value = "sortDir", required = false) String sortDir) {
		int safePage = (page == null || page <= 0) ? 1 : page;
		int safeSize = (size == null || size <= 0) ? 10 : size;
		int offset = (safePage - 1) * safeSize;
		return DefaultRes.build(inventoryService.findInventoryHistory(
				inventoryId, safeSize, offset, sortBy, sortDir));
	}

	@PostMapping("/status")
	@Operation(summary = "재고 정보 변경")
	public ResponseEntity<Long> updateInventoryType(@RequestBody InventoryUpdateTypeRequest request) {
		inventoryService.updateInventoryType(request);
		return DefaultRes.build(request.getInventoryId());
	}

	@PostMapping("/transfer")
	@Operation(summary = "재고 이동", description = "선택 재고를 목적 센터로 복사 이동(원본은 이동 완료)")
	public ResponseEntity<InventoryTransferResponse> transferInventories(
			@Valid @RequestBody InventoryTransferRequest request) {
		return DefaultRes.build(inventoryService.transferInventories(request));
	}

    @GetMapping("/excel-download")
    @Operation(summary = "재고 조회 excel download")
    @PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #request.franchiseId, \"EXCEL\")")
    public ResponseEntity<byte[]> inventoryExcelDownload(
            @ParameterObject FindInventoryFilteredReq request,
            @AuthenticationPrincipal User user) {
        try {
            byte[] excel = inventoryService.inventoryExcelDownload(request);
            String fileName = ExcelUtils.generateExcelFileName("재고목록");
            return ExcelUtils.createExcelResponse(excel, fileName);
        } catch (java.io.IOException e) {
            throw new RuntimeException("엑셀 생성 실패", e);
        }

    }

	@GetMapping("/etc")
	@Operation(summary = "기타품목 과세/영세 조회")
	public ResponseEntity<InventoryResponseData> getEtc(
			String etcType) {
		InventoryResponseData result = inventoryService.getEtc(etcType);
		return DefaultRes.build(result);
	}
}
