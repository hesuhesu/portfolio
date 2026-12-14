package com.hanahearing.ema.admin.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.ema.admin.dto.request.StatConfigUpdateRequest;
import com.hanahearing.ema.admin.dto.response.StatConfigResponse;
import com.hanahearing.ema.admin.dto.response.StatDataResponse;
import com.hanahearing.ema.admin.service.EmaStatConfigAdminService;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/ema/admin/stat-configs")
@Tag(name = "EMA 월간 리포트 설정", description = "EMA 통계 설정 API (관리자)")
public class EmaStatConfigAdminController {

	private final EmaStatConfigAdminService emaStatConfigAdminService;

	@GetMapping
	@Operation(summary = "통계 설정 목록 조회", description = "mo_config_ema_stat 전체 목록 (3행 고정)")
	public ResponseEntity<List<StatConfigResponse>> getAll() {
		return DefaultRes.build(emaStatConfigAdminService.getAll());
	}

	@PutMapping("/{statConfigId}")
	@Operation(summary = "통계 설정 수정", description = "항목명, 타입, 기준질문, 척도질문 수정 (COUNT 타입은 척도 null 강제)")
	public ResponseEntity<StatConfigResponse> update(
			@PathVariable Long statConfigId,
			@Valid @RequestBody StatConfigUpdateRequest request) {
		return DefaultRes.buildUpdateMsg(emaStatConfigAdminService.update(statConfigId, request));
	}

	@GetMapping("/data")
	@Operation(summary = "월간 통계 데이터 조회", description = "mo_config_ema_stat 설정 기반으로 월간 통계 집계. yearMonth 형식: YYYY-MM")
	public ResponseEntity<List<StatDataResponse>> getStatData(
			@RequestParam String yearMonth) {
		return DefaultRes.build(emaStatConfigAdminService.getStatData(yearMonth));
	}
}
