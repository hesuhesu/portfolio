package com.healingsam.angeljournal.owner.community.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.owner.community.dto.req.FlagModifyReq;
import com.healingsam.angeljournal.owner.community.dto.req.NoticeSaveReq;
import com.healingsam.angeljournal.owner.community.dto.req.NoticeModifyReq;
import com.healingsam.angeljournal.owner.community.service.OwnerCommunityService;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Owner 전용 커뮤니티 관리 API
 * 공지사항 및 모든 게시글에 대한 관리 기능 제공
 */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/owner/community")
@Tag(name = "커뮤니티 Owner API", description = "시스템 관리자(Owner) 전용 커뮤니티 관리 API")
@PreAuthorize("@authUtils.isOwner()")
public class OwnerCommunityController {

    private final OwnerCommunityService ownerCommunityService;

    @Operation(
            summary = "[Owner] 공지사항 공개/비공개 토글",
            description = "공지사항의 공개/비공개 상태를 변경합니다 (Owner만 가능)"
    )
    @PatchMapping("/notice/{oid}/flag")
    public ResponseEntity<ApiResponse<Void>> updateNoticeFlag(
            @Parameter(description = "공지사항 OID", example = "1", required = true)
            @PathVariable Integer oid,
            @Valid @RequestBody FlagModifyReq request,
            @AuthenticationPrincipal AuthenticationObject ao
    ) {
        request.setOid(oid);
        ownerCommunityService.modifyNoticeFlag(request, ao);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(
            summary = "[Owner] QNA 공개/비공개 토글",
            description = "QNA의 공개/비공개 상태를 변경합니다 (Owner만 가능)"
    )
    @PatchMapping("/qna/{oid}/flag")
    public ResponseEntity<ApiResponse<Void>> updateQnaFlag(
            @Parameter(description = "QNA OID", example = "1", required = true)
            @PathVariable Integer oid,
            @Valid @RequestBody FlagModifyReq request,
            @AuthenticationPrincipal AuthenticationObject ao
    ) {
        request.setOid(oid);
        ownerCommunityService.modifyQnaFlag(request, ao);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(
            summary = "[Owner] 공지사항 생성",
            description = "새로운 공지사항을 생성합니다 (Owner만 가능)"
    )
    @PostMapping("/notice")
    public ResponseEntity<ApiResponse<Integer>> createNotice(
            @Valid @ModelAttribute NoticeSaveReq request,
            @AuthenticationPrincipal AuthenticationObject ao,
            HttpServletRequest httpRequest
    ) {
        Integer oid = ownerCommunityService.saveNotice(request, ao, httpRequest);
        return DefaultRes.buildCreateMsg(oid);
    }

    @Operation(
            summary = "[Owner] 공지사항 수정",
            description = "공지사항을 수정합니다 (Owner만 가능)"
    )
    @PutMapping("/notice/{oid}")
    public ResponseEntity<ApiResponse<Void>> modifyNotice(
            @Parameter(description = "게시글 OID", example = "1", required = true)
            @PathVariable Integer oid,
            @Valid @ModelAttribute NoticeModifyReq request,
            @AuthenticationPrincipal AuthenticationObject ao,
            HttpServletRequest httpRequest
    ) {
        request.setOid(oid);
        ownerCommunityService.modifyNotice(request, ao, httpRequest);
        return DefaultRes.buildUpdateMsg();
    }

    @Operation(
            summary = "[Owner] 공지사항 단일 삭제",
            description = "공지사항을 삭제합니다 (Owner만 가능)"
    )
    @DeleteMapping("/notice/{oid}")
    public ResponseEntity<ApiResponse<Void>> deleteNotice(
            @Parameter(description = "삭제할 공지사항 OID", example = "1", required = true)
            @PathVariable Integer oid,
            @AuthenticationPrincipal AuthenticationObject ao
    ) {
        ownerCommunityService.removeNotice(oid, ao);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(
            summary = "[Owner] 공지사항 다중 삭제",
            description = "공지사항을 일괄 삭제합니다 (Owner만 가능)"
    )
    @DeleteMapping("/notice")
    public ResponseEntity<ApiResponse<Void>> deleteNotices(
            @Parameter(description = "삭제할 공지사항 OID 목록", example = "[1, 2, 3]")
            @RequestParam List<Integer> oids,
            @AuthenticationPrincipal AuthenticationObject ao
    ) {
        ownerCommunityService.removeNotices(oids, ao);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(
            summary = "[Owner] QNA 단일 삭제",
            description = "QNA를 삭제합니다 (Owner만 가능)"
    )
    @DeleteMapping("/qna/{oid}")
    public ResponseEntity<ApiResponse<Void>> deleteQna(
            @Parameter(description = "삭제할 QNA OID", example = "1", required = true)
            @PathVariable Integer oid,
            @AuthenticationPrincipal AuthenticationObject ao
    ) {
        ownerCommunityService.removeQna(oid, ao);
        return DefaultRes.buildDeleteMsg();
    }

    @Operation(
            summary = "[Owner] QNA 다중 삭제",
            description = "QNA를 일괄 삭제합니다 (Owner만 가능)"
    )
    @DeleteMapping("/qna")
    public ResponseEntity<ApiResponse<Void>> deleteQnas(
            @Parameter(description = "삭제할 QNA OID 목록", example = "[1, 2, 3]")
            @RequestParam List<Integer> oids,
            @AuthenticationPrincipal AuthenticationObject ao
    ) {
        ownerCommunityService.removeQnas(oids, ao);
        return DefaultRes.buildDeleteMsg();
    }
}
