package com.hanahearing.ema.admin.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.ema.admin.dto.request.PointSettingBulkUpdateRequest;
import com.hanahearing.ema.admin.dto.request.PointSettingUpdateRequest;
import com.hanahearing.ema.admin.dto.response.PointSettingResponse;
import com.hanahearing.ema.admin.service.EmaPointSettingAdminService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/ema/admin/point-settings")
@Tag(name = "EMA 적립금 관리", description = "EMA 적립금 정책 API (관리자)")
public class EmaPointSettingAdminController {

	private final EmaPointSettingAdminService emaPointSettingAdminService;

	@GetMapping
	@Operation(summary = "적립금 정책 목록 조회", description = "mo_config_point 전체 목록 (4행 고정)")
	public ResponseEntity<List<PointSettingResponse>> getAll() {
		return DefaultRes.build(emaPointSettingAdminService.getAll());
	}

	@PutMapping("/{policyName}")
	@Operation(summary = "적립금 금액 수정", description = "policy_name별 금액 수정 (0 이상)")
	public ResponseEntity<PointSettingResponse> updateValue(
			@PathVariable String policyName,
			@Valid @RequestBody PointSettingUpdateRequest request) {
		return DefaultRes.buildUpdateMsg(
				emaPointSettingAdminService.updateValue(policyName, request));
	}

	@PutMapping
	@Operation(summary = "적립금 금액 일괄 수정", description = "mo_config_point 목록 일괄 수정 (0 이상)")
	public ResponseEntity<List<PointSettingResponse>> updateValues(
			@Valid @RequestBody PointSettingBulkUpdateRequest request) {
		return DefaultRes.buildUpdateMsg(
				emaPointSettingAdminService.updateValues(request.getItems()));
	}
}
