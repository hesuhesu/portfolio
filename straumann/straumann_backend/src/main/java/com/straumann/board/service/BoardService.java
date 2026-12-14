package com.straumann.board.service;

import com.straumann.board.dto.req.GetBoardListReq;
import com.straumann.board.dto.req.PatchBoardReq;
import com.straumann.board.dto.req.UploadBoardFileReq;
import com.straumann.board.dto.req.UploadBoardReq;
import com.straumann.board.dto.res.GetBoardDetailRes;
import com.straumann.board.dto.res.GetBoardListRes;
import com.straumann.board.dto.res.GetBoardRes;
import com.straumann.board.dto.res.SelectDeleteBoardFileRes;
import com.straumann.board.mapper.BoardFileMapper;
import com.straumann.board.mapper.BoardMapper;
import com.straumann.common.PaginationRes;
import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.util.FileUtil;
import com.straumann.common.file.validator.FileValidator;
import com.straumann.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.UUID;

import static com.straumann.common.exception.enums.ExceptionEnum.FILE_DELETE_FAIL;
import static com.straumann.common.exception.enums.ExceptionEnum.FILE_UPLOAD_FAILED;

@Service
@RequiredArgsConstructor
@Slf4j
public class BoardService {
    @Value("${file.uploadPath}")
    private String uploadPath;
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            ".png", ".jpg", ".jpeg", ".gif",
            ".pdf",
            ".xls", ".xlsx"   // ⭐ 추가
    );
    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
            "image/png",
            "image/jpeg",
            "image/gif",
            "application/pdf",
            "application/vnd.ms-excel", // .xls
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" // .xlsx
    );
    private final FileValidator fileValidator;
    private final BoardMapper boardMapper;
    private final BoardFileMapper boardFileMapper;

    @Transactional
    public GetBoardDetailRes uploadBoard(LoginRes user, List<MultipartFile> files, UploadBoardReq req) {
        GetBoardDetailRes res = GetBoardDetailRes.builder().build();
        boardMapper.insertBoard(req);
        res.setId(req.getBoardId());
        res.setTitle(req.getTitle());
        res.setContent(req.getContent());
        res.setCreatedAt(LocalDateTime.now());
        res.setViewCount(0L);
        if(files == null || files.isEmpty()) {
            return res;
        }

        List<UploadBoardFileReq> uploadBoardFileReqs = saveBoardFiles(user, req.getBoardId(), files);

        res.setFile(uploadBoardFileReqs);

        return res;
    }

    private List<UploadBoardFileReq> saveBoardFiles(LoginRes user, Long boardId, List<MultipartFile> files) {
        try {
            Path boardDir = Paths.get(uploadPath, "Board", String.valueOf(boardId));
            Files.createDirectories(boardDir);
            List<UploadBoardFileReq> uploadBoardFileReqs = new ArrayList<>();
            for(MultipartFile file : files) {
                if(file == null) {
                    continue;
                }
                fileValidator.validateFile(file, ALLOWED_EXTENSIONS, ALLOWED_CONTENT_TYPES);

                String originalName = file.getOriginalFilename();
                String extension = FileUtil.getExtension(originalName);
                String storedName = UUID.randomUUID() + extension;

                Path targetPath = boardDir.resolve(storedName);
                Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

                UploadBoardFileReq uploadBoardFileReq = UploadBoardFileReq.builder()
                        .boardId(boardId)
                        .url(storedName)
                        .originalName(originalName)
                        .build();

                boardFileMapper.insertBoardFile(uploadBoardFileReq);
                uploadBoardFileReqs.add(uploadBoardFileReq);
            }

            return uploadBoardFileReqs;

        } catch (IOException | IllegalArgumentException e) {
            log.warn("게시글 파일 업로드 중 에러 발생 - user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new CommonExceptions(FILE_UPLOAD_FAILED);
        }
    }

    @Transactional
    public GetBoardDetailRes getBoardDetail(LoginRes user, Long id) {
        boardMapper.increaseViewCount(id);
        GetBoardRes boardRes = boardMapper.selectBoard(id);
        List<UploadBoardFileReq> uploadBoardFileReqs = boardFileMapper.selectBoardFile(id);
        return GetBoardDetailRes.builder()
                .id(boardRes.getId())
                .title(boardRes.getTitle())
                .content(boardRes.getContent())
                .createdAt(boardRes.getCreatedAt())
                .viewCount(boardRes.getViewCount())
                .file(uploadBoardFileReqs)
                .build();
    }

    @Transactional(readOnly = true)
    public PaginationRes<GetBoardListRes> getBoardList(LoginRes user, GetBoardListReq req) {
        List<GetBoardListRes> getBoardListResList = boardMapper.getBoardListRes(req);
        long totalCount = boardMapper.getBoardCount();
        int totalPage = (int) Math.ceil((double) totalCount / req.getSize());
        return PaginationRes.<GetBoardListRes>builder()
                .list(getBoardListResList)
                .page(req.getPage())
                .size(req.getSize())
                .totalCount(totalCount)
                .totalPage(totalPage)
                .build();
    }

    @Transactional
    public GetBoardDetailRes patchBoard(LoginRes user, List<MultipartFile> files, PatchBoardReq req) {
        GetBoardDetailRes res = GetBoardDetailRes.builder().build();
        List<Long> fileList = boardFileMapper.getFilePK(req.getBoardId());
        boardMapper.updateBoard(req);
        //기존 파일 삭제하기
        if(fileList != null && !fileList.isEmpty()) {
            List<SelectDeleteBoardFileRes> deleteTargets = boardFileMapper.selectDeleteBoardFile(req.getBoardId());

            for(SelectDeleteBoardFileRes deleteBoardFileRes : deleteTargets) {
                Path filePath = Paths.get(uploadPath, "Board",
                        String.valueOf(req.getBoardId()),
                        deleteBoardFileRes.getUrl());

                try {
                    Files.deleteIfExists(filePath);
                } catch (IOException e) {
                    log.warn("patchBoard 오류 발생 - user : {}, exceptionMessage : {}", user.getUid(), e.getMessage());
                    throw new CommonExceptions(FILE_DELETE_FAIL);
                }
            }

            boardFileMapper.deleteBoardFile(req.getBoardId());
        }
        List<UploadBoardFileReq> uploadBoardFileReqs = new ArrayList<>();
        if (files != null && !files.isEmpty()) {
            uploadBoardFileReqs = saveBoardFiles(user, req.getBoardId(), files);
        }

        GetBoardRes boardRes = boardMapper.selectBoard(req.getBoardId());
        res.setId(req.getBoardId());
        res.setTitle(boardRes.getTitle());
        res.setContent(boardRes.getContent());
        res.setCreatedAt(boardRes.getCreatedAt());
        res.setViewCount(boardRes.getViewCount());
        res.setFile(uploadBoardFileReqs);
        return res;
    }

    @Transactional
    public Void deleteBoard(LoginRes user, Long id) {
        List<Long> fileList = boardFileMapper.getFilePK(id);
        if(fileList != null && !fileList.isEmpty()) {
            List<SelectDeleteBoardFileRes> deleteTargets = boardFileMapper.selectDeleteBoardFile(id);

            for(SelectDeleteBoardFileRes deleteBoardFileRes : deleteTargets) {
                Path filePath = Paths.get(uploadPath, "Board",
                        String.valueOf(id),
                        deleteBoardFileRes.getUrl());

                try {
                    Files.deleteIfExists(filePath);
                } catch (IOException e) {
                    log.warn("deleteBoard 오류 발생 - user : {}, exceptionMessage : {}", user.getUid(), e.getMessage());
                    throw new CommonExceptions(FILE_DELETE_FAIL);
                }
            }

            boardFileMapper.deleteBoardFile(id);
        }
        boardMapper.deleteBoard(id);
        return null;
    }
}
