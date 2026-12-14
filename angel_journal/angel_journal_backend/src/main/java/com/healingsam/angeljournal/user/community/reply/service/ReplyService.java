package com.healingsam.angeljournal.user.community.reply.service;

import com.healingsam.angeljournal.common.utils.HttpUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.community.mapper.CommunityMapper;
import com.healingsam.angeljournal.user.community.reply.dto.req.ReplyModifyReq;
import com.healingsam.angeljournal.user.community.reply.dto.req.ReplySaveReq;
import com.healingsam.angeljournal.user.community.reply.dto.res.ReplyListRes;
import com.healingsam.angeljournal.user.community.reply.mapper.ReplyMapper;
import com.healingsam.angeljournal.user.domain.Community;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.domain.Reply;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.file.dto.req.FileReq;
import com.healingsam.angeljournal.user.file.dto.req.FileSaveReq;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.service.FileService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class ReplyService {

    private final ReplyMapper replyMapper;
    private final CommunityMapper communityMapper;
    private final FileService fileService;

    /**
     * 댓글 목록 조회 (계층 구조)
     */
    public List<ReplyListRes> findReplyList(Integer comId, AuthenticationObject ao) {
        Integer currentMemberOid = ao != null && ao.getMember() != null ? ao.getMember().getOid() : null;
        String currentAdminYn = ao != null && ao.getMember() != null ? ao.getMember().getAdminYn() : null;

        // 댓글 목록 조회
        List<ReplyListRes> allReplies = replyMapper.selectReplyList(comId, currentMemberOid, currentAdminYn);

        // 각 댓글의 첨부파일 목록 조회
        for (ReplyListRes reply : allReplies) {
            FileReq fileReq = FileReq.forImageList(FileDomain.REPLY, reply.getOid());
            List<FileRes> fileResList = fileService.fileList(fileReq);

            // FileRes를 FileInfo로 변환
            List<ReplyListRes.FileInfo> files = fileResList.stream()
                    .map(ReplyListRes.FileInfo::from)
                    .collect(Collectors.toList());

            reply.setFiles(files);
        }

        // ID 마스킹 처리 (일반 사용자이고 본인 댓글이 아니며, 최고관리자 댓글이 아닌경우)
        for (ReplyListRes reply : allReplies) {
            if (StringProcessingUtils.shouldMaskForPrivacy(ao, reply.getIsMine()) &&
                !reply.getId().equals("admin")
            ) {
                reply.setId(StringProcessingUtils.maskId(reply.getId()));
                reply.setName(StringProcessingUtils.maskId(reply.getName()));
            }
        }

        // 비밀댓글 내용 마스킹 처리 (canView가 false인 경우, 단 최고관리자는 제외)
        for (ReplyListRes reply : allReplies) {
            if (reply.getSecretYn() == 1 && 
                reply.getCanView() != null && 
                !reply.getCanView() && 
                !"Y".equals(currentAdminYn)) {
                reply.setReply("비밀댓글입니다.");
                // 비밀댓글인 경우 파일 목록도 비우기
                reply.setFiles(new ArrayList<>());
            }
        }

        // 계층 구조로 변환
        return buildHierarchy(allReplies);
    }

    /**
     * 댓글 생성
     */
    @Transactional
    public Integer saveReply(ReplySaveReq request, AuthenticationObject ao, HttpServletRequest httpRequest) {
        Member currentMember = ao.getMember();

        // 게시글 존재 여부 확인
        Community community = communityMapper.selectByOid(request.getComId());
        if (community == null) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // 부모 댓글 존재 여부 확인 (답글인 경우)
        if (request.getParentReplyOid() != null) {
            Reply parentReply = replyMapper.selectByOid(request.getParentReplyOid());
            if (parentReply == null) {
                throw new CommonException(ExceptionCode.REPLY_PARENT_NOT_FOUND);
            }
        }

        // 요청 정보 설정
        request.setId(currentMember.getMemberId());
        request.setRegistMemoid(currentMember.getOid());
        request.setIpaddress(HttpUtils.getClientIpAddress(httpRequest));

        // 권한 설정
        request.setAuth(currentMember.getAuthLevel());

        // Reply 엔티티 생성
        Reply reply = request.toEntity();

        // DB 저장 (파일 업로드 전에 먼저 저장하여 OID 생성)
        int result = replyMapper.insertReply(reply);
        if (result == 0) {
            throw new CommonException(ExceptionCode.REPLY_INSERT_ERROR);
        }

        // 파일 업로드 처리 (FileService 사용)
        if (request.getFiles() != null && !request.getFiles().isEmpty()) {
            // 파일 개수 검증 (최대 5개)
            if (request.getFiles().size() > 5) {
                throw new CommonException(ExceptionCode.REPLY_FILE_COUNT_EXCEEDED);
            }

            // 빈 파일 필터링
            List<Object> validFiles = request.getFiles().stream()
                    .filter(file -> !file.isEmpty())
                    .collect(Collectors.toList());

            if (!validFiles.isEmpty()) {
                FileSaveReq fileSaveReq = FileSaveReq.forImageUpload(FileDomain.REPLY, reply.getOid());
                fileService.saveFile(fileSaveReq, (List<org.springframework.web.multipart.MultipartFile>) (List<?>) validFiles);
            }
        }

        log.info("댓글 생성 완료 - oid: {}, comId: {}, parentReplyOid: {}", reply.getOid(), reply.getComId(), reply.getParentReplyOid());
        return reply.getOid();
    }

    /**
     * 댓글 수정
     * 권한 체크는 Controller에서 완료됨
     */
    @Transactional
    public void modifyReply(ReplyModifyReq request, AuthenticationObject ao, HttpServletRequest httpRequest) {
        Reply existing = replyMapper.selectByOid(request.getOid());
        if (existing == null) {
            throw new CommonException(ExceptionCode.REPLY_NOT_FOUND);
        }

        // 요청 정보 설정
        request.setUpdateMemoid(ao.getMember().getOid());
        request.setIpaddress(HttpUtils.getClientIpAddress(httpRequest));

        // 특정 파일 삭제 처리 (개별 파일 OID로 삭제)
        if (request.getDeleteFileOids() != null && !request.getDeleteFileOids().isEmpty()) {
            for (Integer fileOid : request.getDeleteFileOids()) {
                try {
                    fileService.removeFile(FileDomain.REPLY, fileOid);
                } catch (Exception e) {
                    log.warn("파일 삭제 실패 - fileOid: {}, error: {}", fileOid, e.getMessage());
                    // 파일 삭제 실패해도 계속 진행 (부분 실패 허용)
                }
            }
        }

        // 새로운 파일 업로드 처리 (기존 파일에 추가)
        if (request.getFiles() != null && !request.getFiles().isEmpty()) {
            // 기존 파일 개수 조회
            FileReq fileReq = FileReq.forImageList(FileDomain.REPLY, request.getOid());
            List<FileRes> existingFiles = fileService.fileList(fileReq);

            // 삭제 예정 파일 제외한 현재 파일 개수
            int remainingFileCount = existingFiles.size();
            if (request.getDeleteFileOids() != null && !request.getDeleteFileOids().isEmpty()) {
                remainingFileCount -= request.getDeleteFileOids().size();
            }

            // 새 파일 개수
            int newFileCount = request.getFiles().size();

            // 총 파일 개수 검증 (최대 5개)
            if (remainingFileCount + newFileCount > 5) {
                throw new CommonException(ExceptionCode.REPLY_TOTAL_FILE_COUNT_EXCEEDED);
            }

            // 빈 파일 필터링
            List<Object> validFiles = request.getFiles().stream()
                    .filter(file -> !file.isEmpty())
                    .collect(Collectors.toList());

            if (!validFiles.isEmpty()) {
                FileSaveReq fileSaveReq = FileSaveReq.forImageUpload(FileDomain.REPLY, request.getOid());
                fileService.saveFile(fileSaveReq, (List<org.springframework.web.multipart.MultipartFile>) (List<?>) validFiles);
            }
        }

        // DB 업데이트
        Reply updateData = request.toEntity(existing);
        int result = replyMapper.updateReply(updateData);
        if (result == 0) {
            throw new CommonException(ExceptionCode.REPLY_UPDATE_ERROR);
        }

        log.info("댓글 수정 완료 - oid: {}", request.getOid());
    }

    /**
     * 댓글 삭제 (단일 삭제)
     * 권한 체크는 Controller에서 완료됨
     */
    @Transactional
    public void removeReply(Integer oid, AuthenticationObject ao) {
        Reply reply = replyMapper.selectByOid(oid);
        if (reply == null) {
            throw new CommonException(ExceptionCode.REPLY_NOT_FOUND);
        }

        // 자식 댓글(답글) 삭제
        List<Reply> childReplies = replyMapper.selectChildReplies(oid);
        for (Reply child : childReplies) {
            // 자식 댓글의 파일 삭제 (FileService 사용)
            FileReq fileReq = FileReq.forImageList(FileDomain.REPLY, child.getOid());
            List<FileRes> childFiles = fileService.fileList(fileReq);
            for (FileRes file : childFiles) {
                fileService.removeFile(FileDomain.REPLY, file.getOid());
            }
        }
        replyMapper.deleteChildReplies(oid);

        // 현재 댓글의 파일 삭제 (FileService 사용)
        FileReq fileReq = FileReq.forImageList(FileDomain.REPLY, oid);
        List<FileRes> files = fileService.fileList(fileReq);
        for (FileRes file : files) {
            fileService.removeFile(FileDomain.REPLY, file.getOid());
        }

        // 댓글 삭제
        int result = replyMapper.deleteReply(oid);
        if (result == 0) {
            throw new CommonException(ExceptionCode.REPLY_DELETE_ERROR);
        }

        log.info("댓글 삭제 완료 - oid: {}, 자식 댓글 개수: {}", oid, childReplies.size());
    }

    // ========== Private Helper Methods ==========

    /**
     * 댓글 목록을 계층 구조로 변환
     */
    private List<ReplyListRes> buildHierarchy(List<ReplyListRes> allReplies) {
        // parentReplyOid가 null인 원댓글만 추출
        List<ReplyListRes> rootReplies = allReplies.stream()
                .filter(reply -> reply.getParentReplyOid() == null)
                .collect(Collectors.toList());

        // parentReplyOid로 그룹화
        Map<Integer, List<ReplyListRes>> childrenMap = allReplies.stream()
                .filter(reply -> reply.getParentReplyOid() != null)
                .collect(Collectors.groupingBy(ReplyListRes::getParentReplyOid));

        // 각 원댓글에 자식 댓글 설정
        for (ReplyListRes root : rootReplies) {
            List<ReplyListRes> children = childrenMap.get(root.getOid());
            if (children != null) {
                root.setChildReplies(children);
            } else {
                root.setChildReplies(new ArrayList<>());
            }
        }

        return rootReplies;
    }
}
