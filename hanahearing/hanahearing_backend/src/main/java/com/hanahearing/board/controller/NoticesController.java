package com.hanahearing.board.controller;

import com.hanahearing.board.dto.model.BoardData;
import com.hanahearing.board.dto.model.NoticesCommentData;
import com.hanahearing.board.dto.req.*;
import com.hanahearing.board.dto.res.FindBoardRes;
import com.hanahearing.board.dto.res.GetAuthForCreateNoticeRes;
import com.hanahearing.board.dto.res.GetBoardDetailRes;
import com.hanahearing.board.dto.res.GetNoticesCommentRes;
import com.hanahearing.board.service.NoticesService;
import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/board/notice/")
@Tag(name = "공지사항", description = "")
public class NoticesController {

	private final NoticesService noticesService;

	// 공지사항 목록 조회
	@PostMapping(value = "list")
	@Operation(summary = "공지사항 목록 조회", description = "")
	public ResponseEntity<FindBoardRes> findNoticesList(@AuthenticationPrincipal User user,
			@RequestBody @Valid FindBoardReq req) {
		return DefaultRes.build(noticesService.findNotices(req, user));
	}

	// 공지사항 상세 조회
	@GetMapping(value = "{noticesId}")
	@Operation(summary = "공지사항 상세 조회", description = "")
	public ResponseEntity<GetBoardDetailRes> getNoticesDetail(@AuthenticationPrincipal User user,
			@PathVariable(value = "noticesId") Integer noticesId) {
		return DefaultRes.build(noticesService.getNoticesDetail(user, noticesId));
	}

	// 공지사항 작성
	@PostMapping(value = "", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "공지사항 작성, 본점만 가능, 가맹점도 직영점이면 가능", description = "")
	public ResponseEntity<Integer> createNotices(@AuthenticationPrincipal User user,
			@ModelAttribute @Valid CreateBoardReq req) {
		return DefaultRes.build(noticesService.createNotices(user, req));
	}

	// 공지사항 수정
	@PutMapping(value = "{noticesId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "공지사항 수정, 본점만 가능", description = "")
	public ResponseEntity<Integer> updateNotices(@AuthenticationPrincipal User user,
			@PathVariable(value = "noticesId") Integer noticesId,
			@ModelAttribute @Valid UpdateBoardReq req) {
		return DefaultRes.build(noticesService.updateNotices(user, noticesId, req));
	}

	// 공지사항 삭제
	@DeleteMapping(value = "{noticesId}")
	@Operation(summary = "공지사항 삭제, 본점만 가능", description = "")
	public ResponseEntity<?> deleteNotices(@AuthenticationPrincipal User user,
			@PathVariable(value = "noticesId") Integer noticesId) {
		noticesService.deleteNotices(user, noticesId);
		return DefaultRes.buildDeleteMsg();
	}

	// 읽지 않은 공지사항 조회
	@GetMapping(value = "unread")
	@Operation(summary = "읽지 않은 공지사항 조회", description = "")
	public ResponseEntity<List<BoardData>> getUnreadNotices(@AuthenticationPrincipal User user) {
		return DefaultRes.build(noticesService.getUnreadNotices(user));
	}

	// 공지사항 읽음 처리
	@PostMapping(value = "{noticesId}/read")
	@Operation(summary = "공지사항 읽음 처리", description = "")
	public ResponseEntity<DefaultRes> markNoticeAsRead(@AuthenticationPrincipal User user,
			@PathVariable(value = "noticesId") Integer noticesId) {
		noticesService.markNoticeAsRead(user, noticesId);
		return DefaultRes.build(null, "공지사항이 읽음 처리되었습니다.");
	}

	//가맹점, 직원 계정에서 공지사항 게시할 권한이 있는지 검사하는 api
	@GetMapping(value = "auth")
	@Operation(summary = "공지사항 권한 검사", description = "")
	public ResponseEntity<GetAuthForCreateNoticeRes> getAuthForCreateNotice(
			@AuthenticationPrincipal User user,
			@ParameterObject @Valid GetAuthForCreateNoticeReq req
	) {
		return DefaultRes.build(noticesService.getAuthForCreateNotice(user, req));
	}

//	@GetMapping(value = "{noticesId}/comment")
//	@Operation(summary = "공지사항 댓글 조회", description = "공지사항 댓글을 조회한다.")
//	public ResponseEntity<List<>>

	@PostMapping(value = "comment")
	@Operation(summary = "공지사항 댓글 작성", description = "")
	public ResponseEntity<NoticesCommentData> createNoticesComment(
			@AuthenticationPrincipal User user,
			@RequestBody @Valid CreateNoticesCommentReq req
	) {
		return DefaultRes.build(noticesService.createNoticesComment(user, req));
	}

	@GetMapping(value = "comment")
	@Operation(summary = "공지사항 댓글 목록 조회", description = "")
	public ResponseEntity<List<GetNoticesCommentRes>> getNoticesCommentList(
			@AuthenticationPrincipal User user,
			@ParameterObject @Valid GetNoticesCommentListReq req
	) {
		return DefaultRes.build(noticesService.getNoticesCommentList(user, req));
	}

	@PatchMapping(value = "comment")
	@Operation(summary = "공지사항 댓글 수정", description = "")
	public ResponseEntity<NoticesCommentData> updateNoticesComment(
			@AuthenticationPrincipal User user,
			@RequestBody @Valid UpdateNoticesCommentReq req
	) {
		return DefaultRes.build(noticesService.updateNoticesComment(user, req));
	}

	@DeleteMapping(value = "comment")
	@Operation(summary = "공지사항 댓글 삭제", description = "")
	public ResponseEntity<DefaultRes> deleteNoticesComment(
			@AuthenticationPrincipal User user,
			@RequestBody @Valid DeleteNoticesCommentReq req
	) {
		noticesService.deleteNoticesComment(user, req);
		return DefaultRes.build(null, "댓글이 삭제 처리되었습니다.");
	}
}
