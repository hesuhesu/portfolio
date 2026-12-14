package com.hanahearing.newstatistics.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.newstatistics.dto.model.NewStatisticsChannelItem;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsChannelReq;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsChannelRes;
import com.hanahearing.newstatistics.dto.response.ChannelWithPlatformsItem;
import com.hanahearing.newstatistics.service.NewStatisticsChannelService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/newStatistics/channel")
@Validated
@Tag(name = "신규 통계 채널 관리", description = "광고비 채널 카테고리 CRUD API")
public class NewStatisticsChannelController {

	private final NewStatisticsChannelService newStatisticsChannelService;

	@PostMapping
	@Operation(summary = "채널 등록")
	public ResponseEntity insertChannel(
			@Valid @RequestBody InsertNewStatisticsChannelReq req) {
		return DefaultRes.build(
				newStatisticsChannelService.insertChannel(req));
	}

	@GetMapping
	@Operation(summary = "채널 목록 조회")
	public ResponseEntity<GetNewStatisticsChannelRes> getChannelList() {
		return DefaultRes.build(
				newStatisticsChannelService.getChannelList());
	}

	@GetMapping("/all")
	@Operation(summary = "전체 채널 및 플랫폼 통합 조회",
			description = "모든 채널과 각 채널에 소속된 플랫폼을 한 번에 반환")
	public ResponseEntity<List<ChannelWithPlatformsItem>> getChannelWithPlatforms() {
		return DefaultRes.build(
				newStatisticsChannelService.getChannelWithPlatforms());
	}

	@GetMapping("/{channelId}")
	@Operation(summary = "채널 상세 조회")
	public ResponseEntity<NewStatisticsChannelItem> getChannel(
			@Parameter(description = "채널 ID", example = "1")
			@PathVariable @Positive Long channelId) {
		return DefaultRes.build(
				newStatisticsChannelService.getChannel(channelId));
	}

	@PostMapping("/{channelId}")
	@Operation(summary = "채널 수정")
	public ResponseEntity updateChannel(
			@Parameter(description = "채널 ID", example = "1")
			@PathVariable @Positive Long channelId,
			@Valid @RequestBody UpdateNewStatisticsChannelReq req) {
		newStatisticsChannelService.updateChannel(channelId, req);
		return DefaultRes.build();
	}

	@DeleteMapping("/{channelId}")
	@Operation(summary = "채널 삭제")
	public ResponseEntity deleteChannel(
			@Parameter(description = "채널 ID", example = "1")
			@PathVariable @Positive Long channelId) {
		newStatisticsChannelService.deleteChannel(channelId);
		return DefaultRes.build();
	}
}
