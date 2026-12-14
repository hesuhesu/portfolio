package com.hanahearing.newstatistics.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.newstatistics.dto.model.NewStatisticsPlatformItem;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsPlatformReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsPlatformRes;
import com.hanahearing.newstatistics.service.NewStatisticsPlatformService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/newStatistics/platform")
@Validated
@Tag(name = "신규 통계 플랫폼 관리", description = "광고비 플랫폼 카테고리 CRUD API")
public class NewStatisticsPlatformController {

	private final NewStatisticsPlatformService newStatisticsPlatformService;

	@PostMapping
	@Operation(summary = "플랫폼 등록")
	public ResponseEntity insertPlatform(
			@Valid @RequestBody InsertNewStatisticsPlatformReq req) {
		return DefaultRes.build(
				newStatisticsPlatformService.insertPlatform(req));
	}

	@GetMapping
	@Operation(summary = "플랫폼 목록 조회")
	public ResponseEntity<GetNewStatisticsPlatformRes> getPlatformList(
			@Parameter(description = "채널 ID (필터)", example = "1")
			Long channelId) {
		GetNewStatisticsPlatformReq req = GetNewStatisticsPlatformReq.builder()
				.channelId(channelId)
				.build();
		return DefaultRes.build(
				newStatisticsPlatformService.getPlatformList(req));
	}

	@GetMapping("/{platformId}")
	@Operation(summary = "플랫폼 상세 조회")
	public ResponseEntity<NewStatisticsPlatformItem> getPlatform(
			@Parameter(description = "플랫폼 ID", example = "1")
			@PathVariable @Positive Long platformId) {
		return DefaultRes.build(
				newStatisticsPlatformService.getPlatform(platformId));
	}

	@PostMapping("/{platformId}")
	@Operation(summary = "플랫폼 수정")
	public ResponseEntity updatePlatform(
			@Parameter(description = "플랫폼 ID", example = "1")
			@PathVariable @Positive Long platformId,
			@Valid @RequestBody UpdateNewStatisticsPlatformReq req) {
		newStatisticsPlatformService.updatePlatform(platformId, req);
		return DefaultRes.build();
	}

	@DeleteMapping("/{platformId}")
	@Operation(summary = "플랫폼 삭제")
	public ResponseEntity deletePlatform(
			@Parameter(description = "플랫폼 ID", example = "1")
			@PathVariable @Positive Long platformId) {
		newStatisticsPlatformService.deletePlatform(platformId);
		return DefaultRes.build();
	}
}
