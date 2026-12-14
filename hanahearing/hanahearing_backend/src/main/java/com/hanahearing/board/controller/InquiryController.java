package com.hanahearing.board.controller;

import com.hanahearing.board.dto.req.CreateAndUpdateInquiryCommentReq;
import com.hanahearing.board.dto.req.CreateBoardReq;
import com.hanahearing.board.dto.req.FindInquiryReq;
import com.hanahearing.board.dto.req.UpdateBoardReq;
import com.hanahearing.board.dto.res.FindBoardRes;
import com.hanahearing.board.dto.res.GetInquiryDetailRes;
import com.hanahearing.board.service.InquiryService;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/board/inquiry")
@Tag(name = "1대1문의", description = "")
public class InquiryController {

	private final InquiryService inquiryService;

	// 문의 목록 조회
	@GetMapping
	@Operation(summary = "문의 목록 조회", description = "")
	public ResponseEntity<FindBoardRes> findInquiryList(@Valid FindInquiryReq req) {
		return DefaultRes.build(inquiryService.findInquiry(req));
	}

	// 문의 상세 조회
	@GetMapping(value = "{inquiryId}")
	@Operation(summary = "문의 상세 조회", description = "")
	public ResponseEntity<GetInquiryDetailRes> getInquiryDetail(
			@PathVariable(value = "inquiryId") Integer inquiryId) {
		return DefaultRes.build(inquiryService.getInquiry(inquiryId));
	}

	// 문의 작성
	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "문의 작성", description = "")
	public ResponseEntity<Integer> createInquiry(@AuthenticationPrincipal User user,
			@RequestParam Integer franchiseId,
			@ModelAttribute @Valid CreateBoardReq req) {
		return DefaultRes.buildCreateMsg(inquiryService.createInquiry(user, franchiseId, req));
	}

	// 문의 수정
	@PutMapping(value = "{inquiryId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "문의 수정", description = "")
	public ResponseEntity<Integer> updateInquiry(@AuthenticationPrincipal User user,
			@RequestParam Integer franchiseId,
			@PathVariable(value = "inquiryId") Integer inquiryId,
			@ModelAttribute @Valid UpdateBoardReq req) {
		return DefaultRes.buildUpdateMsg(
				inquiryService.updateInquiry(user, franchiseId, inquiryId, req));
	}

	// 문의 삭제
	@DeleteMapping(value = "{inquiryId}")
	@Operation(summary = "문의 삭제", description = "")
	public ResponseEntity<?> deleteInquiry(@AuthenticationPrincipal User user,
			@PathVariable(value = "inquiryId") Integer inquiryId) {
		inquiryService.deleteInquiry(user, inquiryId);
		return DefaultRes.buildDeleteMsg();
	}

	// 문의 댓글 작성
	@PostMapping(value = "comment")
	@Operation(summary = "문의 댓글 작성", description = "")
	public ResponseEntity<Integer> createInquiryComment(@AuthenticationPrincipal User user,
			@RequestBody @Valid CreateAndUpdateInquiryCommentReq req) {
		return DefaultRes.buildCreateMsg(inquiryService.createInquiryComment(user, req));
	}

	// 문의 댓글 수정
	@PutMapping(value = "comment/{inquiryCommentId}")
	@Operation(summary = "문의 댓글 수정", description = "")
	public ResponseEntity<Integer> updateInquiryComment(@AuthenticationPrincipal User user,
			@PathVariable(value = "inquiryCommentId") Integer inquiryCommentId,
			@RequestBody @Valid CreateAndUpdateInquiryCommentReq req) {
		return DefaultRes.buildUpdateMsg(
				inquiryService.updateInquiryComment(user, inquiryCommentId, req));
	}

	// 문의 댓글 수정
	@DeleteMapping(value = "comment/{inquiryCommentId}")
	@Operation(summary = "문의 댓글 삭제", description = "")
	public ResponseEntity deleteInquiryComment(@AuthenticationPrincipal User user,
			@PathVariable(value = "inquiryCommentId") Integer inquiryCommentId) {
		inquiryService.deleteInquiryComment(user, inquiryCommentId);

		return DefaultRes.buildDeleteMsg();
	}
}
