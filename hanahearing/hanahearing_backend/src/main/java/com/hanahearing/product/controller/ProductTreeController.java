package com.hanahearing.product.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.product.dto.request.BatteryRequest;
import com.hanahearing.product.dto.request.ManufacturerRequest;
import com.hanahearing.product.dto.request.OutputRequest;
import com.hanahearing.product.dto.request.PlatformRequest;
import com.hanahearing.product.dto.request.TypeRequest;
import com.hanahearing.product.dto.response.BatteryDetailResponse;
import com.hanahearing.product.dto.response.ManufacturerDetailResponse;
import com.hanahearing.product.dto.response.OutputDetailResponse;
import com.hanahearing.product.dto.response.PlatformDetailResponse;
import com.hanahearing.product.dto.response.TypeDetailResponse;
import com.hanahearing.product.service.ProductTreeService;
import com.hanahearing.product.tree.dto.res.CategoryTreeNode;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/product-tree")
@Tag(name = "상품 분류", description = "상품 분류 화면 API")
public class ProductTreeController {

	private final ProductTreeService productTreeService;

	@GetMapping("/all")
	@Operation(summary = "상품 분류 트리 조회",
			description = """
					result {
					- platformTree: 카테고리 → 제조사 → 플랫폼
					- outputTree: 카테고리 → 제조사 → 출력
					- typeTree: 카테고리 → 제조사 → 타입
					 }
					 """)
	public ResponseEntity<?> getTrees() {
		Map<String, List<CategoryTreeNode>> result = Map.of(
				"platformTree", productTreeService.getPlatformTree(),
				"outputTree", productTreeService.getOutputTree(),
				"typeTree", productTreeService.getTypeTree(),
				"batteryTree", productTreeService.getBatteryTree()
		);
		return DefaultRes.build(result);
	}

	@GetMapping("/excel")
	@Operation(summary = "상품 분류 엑셀 다운로드")
	public ResponseEntity<Resource> downloadExcel() throws Exception {
		return productTreeService.downloadExcel();
	}

	@GetMapping("/manufacturer/{manufacturerId}")
	@Operation(summary = "제조사 상세 조회")
	public ResponseEntity<ManufacturerDetailResponse> getManufacturerDetail(
			@PathVariable Integer manufacturerId) {
		return DefaultRes.build(productTreeService.getManufacturerDetail(manufacturerId));
	}

	@GetMapping("/platform/{platformId}")
	@Operation(summary = "플랫폼 상세 조회")
	public ResponseEntity<PlatformDetailResponse> getPlatformDetail(
			@PathVariable Integer platformId) {
		return DefaultRes.build(productTreeService.getPlatformDetail(platformId));
	}

	@GetMapping("/output/{hearingAidOutputId}")
	@Operation(summary = "출력 상세 조회")
	public ResponseEntity<OutputDetailResponse> getOutputDetail(
			@PathVariable Long hearingAidOutputId) {
		return DefaultRes.build(productTreeService.getOutputDetail(hearingAidOutputId));
	}

	@GetMapping("/type/{hearingAidTypeId}")
	@Operation(summary = "타입 상세 조회")
	public ResponseEntity<TypeDetailResponse> getTypeDetail(@PathVariable Long hearingAidTypeId) {
		return DefaultRes.build(productTreeService.getTypeDetail(hearingAidTypeId));
	}

	@GetMapping("/battery/{hearingAidBatteryId}")
	@Operation(summary = "배터리 상세 조회")
	public ResponseEntity<BatteryDetailResponse> getBatteryDetail(
			@PathVariable Long hearingAidBatteryId) {
		return DefaultRes.build(productTreeService.getBatteryDetail(hearingAidBatteryId));
	}

	// ----------- insert -----------

	@PostMapping(value = "/manufacturer")
	@Operation(summary = "제조사 추가")
	public ResponseEntity<Long> insertManufacturer(@RequestPart ManufacturerRequest request,
			@RequestPart(required = false) MultipartFile logo) {
		return DefaultRes.buildCreateMsg(productTreeService.insertManufacturer(request, logo));
	}

	@PostMapping("/platform")
	@Operation(summary = "플랫폼 추가")
	public ResponseEntity<Long> insertPlatform(@RequestBody PlatformRequest request) {
		return DefaultRes.buildCreateMsg(productTreeService.insertPlatform(request));
	}

	@PostMapping("/output")
	@Operation(summary = "출력 추가")
	public ResponseEntity<Long> insertOutput(@RequestBody OutputRequest request) {
		return DefaultRes.buildCreateMsg(productTreeService.insertOutput(request));
	}

	@PostMapping("/type")
	@Operation(summary = "타입(형태) 추가")
	public ResponseEntity<Long> insertType(@RequestBody TypeRequest request) {
		return DefaultRes.buildCreateMsg(productTreeService.insertType(request));
	}

	@PostMapping("/battery")
	@Operation(summary = "배터리 추가")
	public ResponseEntity<Long> insertBattery(@RequestBody BatteryRequest request) {
		return DefaultRes.buildCreateMsg(productTreeService.insertBattery(request));
	}

	// ----------- update -----------

	@PutMapping("/manufacturer/{manufacturerId}")
	@Operation(summary = "제조사 수정")
	public ResponseEntity<Map<String, Object>> updateManufacturer(@PathVariable int manufacturerId,
			@RequestPart ManufacturerRequest request,
			@RequestPart(required = false) MultipartFile logo) {
		productTreeService.updateManufacturer(manufacturerId, request, logo);
		return DefaultRes.buildUpdateMsg(Map.of("id", manufacturerId));
	}

	@PutMapping("/platform/{platformId}")
	@Operation(summary = "플랫폼 수정")
	public ResponseEntity<Map<String, Object>> updatePlatform(@PathVariable int platformId,
			@RequestBody PlatformRequest request) {
		productTreeService.updatePlatform(platformId, request);
		return DefaultRes.buildUpdateMsg(Map.of("id", platformId));
	}

	@PutMapping("/output/{outputId}")
	@Operation(summary = "출력 수정")
	public ResponseEntity<Map<String, Object>> updateOutput(@PathVariable Long outputId,
			@RequestBody OutputRequest request) {
		productTreeService.updateOutput(outputId, request);
		return DefaultRes.buildUpdateMsg(Map.of("id", outputId));
	}

	@PutMapping("/type/{typeId}")
	@Operation(summary = "타입(형태) 수정")
	public ResponseEntity<Map<String, Object>> updateType(@PathVariable Long typeId,
			@RequestBody TypeRequest request) {
		productTreeService.updateType(typeId, request);
		return DefaultRes.buildUpdateMsg(Map.of("id", typeId));
	}

	@PutMapping("/battery/{batteryId}")
	@Operation(summary = "배터리 수정")
	public ResponseEntity<Map<String, Object>> updateBattery(@PathVariable Long batteryId,
			@RequestBody BatteryRequest request) {
		productTreeService.updateBattery(batteryId, request);
		return DefaultRes.buildUpdateMsg(Map.of("id", batteryId));
	}

	// ----------- delete -----------

	@DeleteMapping("/manufacturer/{id}")
	@Operation(summary = "제조사 삭제 상태로 변경")
	public ResponseEntity<Map<String, Object>> deleteManufacturer(@PathVariable("id") Integer id) {
		productTreeService.deleteManufacturer(id);
		return DefaultRes.buildUpdateMsg(Map.of("id", id));
	}

	@DeleteMapping("/platform/{id}")
	@Operation(summary = "플랫폼 삭제 상태로 변경")
	public ResponseEntity<Map<String, Object>> deletePlatform(@PathVariable("id") Integer id) {
		productTreeService.deletePlatform(id);
		return DefaultRes.buildUpdateMsg(Map.of("id", id));
	}

	@DeleteMapping("/output/{id}")
	@Operation(summary = "출력 삭제 상태로 변경")
	public ResponseEntity<Map<String, Object>> deleteOutput(@PathVariable("id") Long id) {
		productTreeService.deleteOutput(id);
		return DefaultRes.buildUpdateMsg(Map.of("id", id));
	}

	@DeleteMapping("/type/{id}")
	@Operation(summary = "타입(형태) 삭제 상태로 변경")
	public ResponseEntity<Map<String, Object>> deleteType(@PathVariable("id") Long id) {
		productTreeService.deleteType(id);
		return DefaultRes.buildUpdateMsg(Map.of("id", id));
	}

	@DeleteMapping("/battery/{id}")
	@Operation(summary = "배터리 삭제 상태로 변경")
	public ResponseEntity<Map<String, Object>> deleteBattery(@PathVariable("id") Long id) {
		productTreeService.deleteBattery(id);
		return DefaultRes.buildUpdateMsg(Map.of("id", id));
	}
}
