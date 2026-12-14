package com.straumann.board.controller;

import com.straumann.board.dto.req.GetBoardListReq;
import com.straumann.board.dto.req.PatchBoardReq;
import com.straumann.board.dto.req.UploadBoardReq;
import com.straumann.board.dto.res.GetBoardDetailRes;
import com.straumann.board.dto.res.GetBoardListRes;
import com.straumann.board.service.BoardService;
import com.straumann.common.DefaultRes;
import com.straumann.common.PaginationRes;
import com.straumann.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/board")
@RequiredArgsConstructor
@Tag(name = "게시판 API")
@Slf4j
public class BoardController {
    private final BoardService boardService;

    @Operation(summary = "게시글 등록", description = "게시글을 등록한다.")
    @PreAuthorize("hasRole('1')")
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<DefaultRes.ApiResponse<GetBoardDetailRes>> uploadBoard(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam(value = "files", required = false) List<MultipartFile> files,
            @RequestParam("title") String title,
            @RequestParam("content") String content
    ) {
        UploadBoardReq req = UploadBoardReq.builder()
                .title(title)
                .content(content)
                .build();
        return DefaultRes.build(boardService.uploadBoard(user, files, req));
    }

    @Operation(summary = "게시글 상세 조회", description = "게시글의 상세정보를 조회한다.")
    @GetMapping("/{id}")
    public ResponseEntity<DefaultRes.ApiResponse<GetBoardDetailRes>> getBoardDetail(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        return DefaultRes.build(boardService.getBoardDetail(user, id));
    }

    @Operation(summary = "게시글 목록 조회", description = "게시글 목록을 조회한다.")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<PaginationRes<GetBoardListRes>>> getBoardList(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetBoardListReq req
    ) {
        return DefaultRes.build(boardService.getBoardList(user, req));
    }

    @Operation(summary = "게시글 수정", description = "게시글을 수정한다.")
    @PreAuthorize("hasRole('1')")
    @PatchMapping(consumes = "multipart/form-data")
    public ResponseEntity<DefaultRes.ApiResponse<GetBoardDetailRes>> patchBoard(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam(value = "files", required = false) List<MultipartFile> files,
            @RequestParam("id") Long id,
            @RequestParam("title") String title,
            @RequestParam("content") String content
    ) {
        PatchBoardReq req = PatchBoardReq.builder()
                .boardId(id)
                .title(title)
                .content(content)
                .build();

        return DefaultRes.build(boardService.patchBoard(user, files, req));
    }

    @Operation(summary = "게시글 삭제", description = "게시글을 삭제한다.")
    @PreAuthorize("hasRole('1')")
    @DeleteMapping
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteBoard(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam("id") Long id
    ) {
        return DefaultRes.build(boardService.deleteBoard(user, id));
    }

}
