package com.hanahearing.board.controller;

import com.hanahearing.board.dto.req.CreateBoardReq;
import com.hanahearing.board.dto.req.FindBoardReq;
import com.hanahearing.board.dto.req.UpdateBoardReq;
import com.hanahearing.board.dto.res.FindBoardRes;
import com.hanahearing.board.dto.res.GetBoardDetailRes;
import com.hanahearing.board.service.ResourcesService;
import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/board/resource/")
@Tag(name = "자료실", description = "")
public class ResourcesController {

	private final ResourcesService resourcesService;

	// 자료실 목록 조회
	@PostMapping(value = "list")
	@Operation(summary = "자료실 목록 조회", description = "")
	public ResponseEntity<FindBoardRes> findResourceList(@RequestBody @Valid FindBoardReq req) {
		return DefaultRes.build(resourcesService.findResourceList(req));
	}

	// 자료실 상세조회
	@GetMapping(value = "{resourcesId}")
	@Operation(summary = "자료실 상세 조회", description = "")
	public ResponseEntity<GetBoardDetailRes> getResourceDetail(
			@PathVariable(value = "resourcesId") Integer resourcesId) {
		return DefaultRes.build(resourcesService.getResourceDetail(resourcesId));
	}

	// 자료실 작성
	@PostMapping(value = "", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "자료실 작성, 본점만 가능", description = "")
	public ResponseEntity<Integer> createResource(@AuthenticationPrincipal User user,
			@ModelAttribute @Valid CreateBoardReq req) {
		return DefaultRes.build(resourcesService.createResource(user, req));
	}

	// 자료실 수정
	@PutMapping(value = "{resourcesId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "자료실 수정, 본점만 가능", description = "")
	public ResponseEntity<Integer> updateResource(@AuthenticationPrincipal User user,
			@PathVariable(value = "resourcesId") Integer resourcesId,
			@ModelAttribute @Valid UpdateBoardReq req) {
		return DefaultRes.build(resourcesService.updateResource(user, resourcesId, req));
	}

	// 자료실 삭제
	@DeleteMapping(value = "{resourcesId}")
	@Operation(summary = "자료실 삭제, 본점만 가능", description = "")
	public ResponseEntity<?> deleteResource(@AuthenticationPrincipal User user,
			@PathVariable(value = "resourcesId") Integer resourcesId) {
		resourcesService.deleteResource(user, resourcesId);
		return DefaultRes.buildDeleteMsg();
	}
}
