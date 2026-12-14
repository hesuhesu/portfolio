package com.healingsam.angeljournal.user.community.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.community.dto.req.NoticeListReq;
import com.healingsam.angeljournal.user.community.dto.req.QnaListReq;
import com.healingsam.angeljournal.user.community.dto.req.QnaModifyReq;
import com.healingsam.angeljournal.user.community.dto.req.QnaSaveReq;
import com.healingsam.angeljournal.user.community.dto.res.*;
import com.healingsam.angeljournal.user.community.enums.CommunityType;
import com.healingsam.angeljournal.user.community.reply.dto.req.ReplyModifyReq;
import com.healingsam.angeljournal.user.community.reply.dto.req.ReplySaveReq;
import com.healingsam.angeljournal.user.community.reply.service.ReplyService;
import com.healingsam.angeljournal.user.community.service.CommunityService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/community")
@Tag(name = "커뮤니티 API", description = "공지사항/QnA 게시판 및 댓글 관리")
public class CommunityController {

    private final CommunityService communityService;
    private final ReplyService replyService;

    // ==================== 최근 게시글 API ====================
    @Operation(summary = "최근 QnA 5개 조회", description = "최근 QnA 5개 조회")
    @GetMapping("/qna")
    public ResponseEntity<ApiResponse<List<CommunityPostRes>>> recentQnaList(
            @Parameter(description = "최대 조회 개수")
            @RequestParam(required = false, defaultValue = "4") Integer size,
            @Parameter(description = "게시글 종류('NOTICE': 공지사항, 'QNA': QnA)")
            @RequestParam CommunityType type
    ) {

        List<CommunityPostRes> response = communityService.findCommunityPostTop(size, type);

        return DefaultRes.build(response);
    }

    // ==================== 공지사항 API ====================
    @Operation(summary = "공지사항 목록 조회", description = "공지사항 목록 조회 (페이지네이션, 검색)")
    @GetMapping("/notice/list")
    public ResponseEntity<ApiResponse<NoticeListWrapperRes>> getNoticeList(
        @ParameterObject @Valid NoticeListReq request,
        @ParameterObject @Valid PaginationReq paginationReq,
        @AuthenticationPrincipal AuthenticationObject ao
    ) {
        paginationReq.setOffset();
        NoticeListWrapperRes response = communityService.findNoticeListWithPagination(
            request,
            paginationReq,
            ao
        );
        return DefaultRes.build(response);
    }

    @Operation(summary = "공지사항 상세 조회", description = "공지사항 상세 조회 (조회수 자동 증가)")
    @GetMapping("/notice/{oid}")
    public ResponseEntity<ApiResponse<NoticeDetailRes>> getNoticeDetail(
        @Parameter(description = "게시글 OID", example = "1")
        @PathVariable Integer oid,
        @AuthenticationPrincipal AuthenticationObject ao
    ) {
        NoticeDetailRes response = communityService.findNoticeDetail(oid, ao);
        return DefaultRes.build(response);
    }

    @Operation(summary = "메인 팝업 공지 목록", description = "메인 페이지 팝업 노출 대상 공지 목록 조회")
    @GetMapping("/notice/popup")
    public ResponseEntity<ApiResponse<List<PopupNoticeRes>>> getPopupNoticeList() {
        List<PopupNoticeRes> response = communityService.findPopupNoticeList();
        return DefaultRes.build(response);
    }

    // ==================== QnA API ====================
    @Operation(summary = "QnA 목록 조회", description = "QnA 목록 조회 (페이지네이션, 검색)")
    @GetMapping("/qna/list")
    public ResponseEntity<ApiResponse<QnaListWrapperRes>> getQnaList(
        @ParameterObject @Valid QnaListReq request,
        @ParameterObject @Valid PaginationReq paginationReq,
        @AuthenticationPrincipal AuthenticationObject ao
    ) {
        paginationReq.setOffset();
        QnaListWrapperRes response = communityService.findQnaListWithPagination(
            request,
            paginationReq,
            ao
        );
        return DefaultRes.build(response);
    }

    @Operation(summary = "QnA 상세 조회", description = "QnA 상세 조회 (조회수 자동 증가)")
    @GetMapping("/qna/{oid}")
    public ResponseEntity<ApiResponse<QnaDetailRes>> getQnaDetail(
        @Parameter(description = "게시글 OID", example = "1")
        @PathVariable Integer oid,
        @AuthenticationPrincipal AuthenticationObject ao
    ) {
        QnaDetailRes response = communityService.findQnaDetail(oid, ao);
        return DefaultRes.build(response);
    }

    @Operation(summary = "QnA 생성", description = "QnA 게시글 생성")
    @PostMapping("/qna")
    public ResponseEntity<ApiResponse<Integer>> createQna(
        @Valid @ModelAttribute QnaSaveReq request,
        @AuthenticationPrincipal AuthenticationObject ao,
        HttpServletRequest httpRequest
    ) {
        Integer oid = communityService.saveQna(request, ao, httpRequest);
        return DefaultRes.buildCreateMsg(oid);
    }

    @Operation(summary = "QnA 수정", description = "QnA 게시글 수정 (본인 또는 관리자만 가능)")
    @PutMapping("/qna/{oid}")
    @PreAuthorize("@communityAuthService.canModifyCommunity(#oid)")
    public ResponseEntity<ApiResponse<Void>> updateQna(
        @Parameter(description = "게시글 OID", example = "1")
        @PathVariable Integer oid,
        @Valid @ModelAttribute QnaModifyReq request,
        @RequestParam(value = "deleteFileOids", required = false) List<Integer> deleteFileOidsParam,
        @RequestParam(value = "deleteFileIndexes", required = false) List<Integer> deleteFileIndexesParam,
        @AuthenticationPrincipal AuthenticationObject ao,
        HttpServletRequest httpRequest
    ) {
        request.setOid(oid);
        if (deleteFileOidsParam != null && !deleteFileOidsParam.isEmpty()) {
            request.setDeleteFileOids(deleteFileOidsParam);
        }
        if (deleteFileIndexesParam != null && !deleteFileIndexesParam.isEmpty()) {
            request.setDeleteFileIndexes(deleteFileIndexesParam);
        }
        communityService.modifyQna(request, ao, httpRequest);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "QnA 삭제", description = "QnA 게시글 삭제 (본인만 가능)")
    @DeleteMapping("/qna/{oid}")
    @PreAuthorize("@communityAuthService.canDeleteCommunity(#oid)")
    public ResponseEntity<ApiResponse<Void>> deleteQna(
        @Parameter(description = "게시글 OID", example = "1")
        @PathVariable Integer oid,
        @AuthenticationPrincipal AuthenticationObject ao
    ) {
        communityService.removeQna(oid, ao);
        return DefaultRes.buildDeleteMsg();
    }

    // ==================== 댓글 API ====================

    @Operation(summary = "댓글 생성", description = "댓글 또는 답글 생성 (로그인 필요)")
    @PostMapping("/{comId}/reply")
    public ResponseEntity<ApiResponse<Integer>> createReply(
        @Parameter(description = "게시글 OID", example = "1")
        @PathVariable Integer comId,
        @Valid @ModelAttribute ReplySaveReq request,
        @AuthenticationPrincipal AuthenticationObject ao,
        HttpServletRequest httpRequest
    ) {
        request.setComId(comId);
        Integer oid = replyService.saveReply(request, ao, httpRequest);
        return DefaultRes.buildCreateMsg(oid);
    }

    @Operation(summary = "댓글 수정", description = "댓글 수정 (본인, 게시글작성자, 관리자만 가능)")
    @PutMapping("/reply/{oid}")
    @PreAuthorize("@communityAuthService.canModifyReply(#oid)")
    public ResponseEntity<ApiResponse<Void>> updateReply(
        @Parameter(description = "댓글 OID", example = "1")
        @PathVariable Integer oid,
        @Valid @ModelAttribute ReplyModifyReq request,
        @AuthenticationPrincipal AuthenticationObject ao,
        HttpServletRequest httpRequest
    ) {
        request.setOid(oid);
        replyService.modifyReply(request, ao, httpRequest);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "댓글 삭제", description = "댓글 삭제 (본인, 게시글작성자, 관리자만 가능, 하드 삭제, 자식 댓글도 함께 삭제)")
    @DeleteMapping("/reply/{oid}")
    @PreAuthorize("@communityAuthService.canDeleteReply(#oid)")
    public ResponseEntity<ApiResponse<Void>> deleteReply(
        @Parameter(description = "댓글 OID", example = "1")
        @PathVariable Integer oid,
        @AuthenticationPrincipal AuthenticationObject ao
    ) {
        replyService.removeReply(oid, ao);
        return DefaultRes.buildDeleteMsg();
    }
}
