package com.healingsam.angeljournal.owner.community.service;

import com.healingsam.angeljournal.common.utils.AesUtils;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.HttpUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.owner.community.dto.req.FlagModifyReq;
import com.healingsam.angeljournal.owner.community.dto.req.NoticeSaveReq;
import com.healingsam.angeljournal.owner.community.dto.req.NoticeModifyReq;
import com.healingsam.angeljournal.owner.community.mapper.OwnerCommunityMapper;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.community.mapper.CommunityMapper;
import com.healingsam.angeljournal.user.community.reply.mapper.ReplyMapper;
import com.healingsam.angeljournal.user.domain.Community;
import com.healingsam.angeljournal.user.domain.Member;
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
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

/**
 * Owner 전용 커뮤니티 서비스
 * 공지사항 및 모든 게시글 관리 기능 제공
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class OwnerCommunityService {

    private final OwnerCommunityMapper ownerCommunityMapper;
    private final CommunityMapper communityMapper;
    private final ReplyMapper replyMapper;
    private final FileService fileService;
    private final AuthUtils authUtils;

    /**
     * 공지사항 공개/비공개 상태 변경 (Owner 전용)
     */
    @Transactional
    public void modifyNoticeFlag(FlagModifyReq request, AuthenticationObject ao) {
        // 공지사항 존재 및 category 확인
        Community existing = ownerCommunityMapper.selectByOid(request.getOid());
        if (existing == null || existing.getCategory() != 1) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // DB 업데이트
        int result = ownerCommunityMapper.updateFlag(request.getOid(), request.getFlag());
        if (result == 0) {
            throw new CommonException(ExceptionCode.COMMUNITY_UPDATE_ERROR);
        }

        log.info("[Owner] 공지사항 공개/비공개 상태 변경 - oid: {}, flag: {}, by: {}",
                 request.getOid(), request.getFlag(), ao.getMember().getOid());
    }

    /**
     * QNA 공개/비공개 상태 변경 (Owner 전용)
     */
    @Transactional
    public void modifyQnaFlag(FlagModifyReq request, AuthenticationObject ao) {
        // QNA 존재 및 category 확인
        Community existing = ownerCommunityMapper.selectByOid(request.getOid());
        if (existing == null || existing.getCategory() != 2) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // DB 업데이트
        int result = ownerCommunityMapper.updateFlag(request.getOid(), request.getFlag());
        if (result == 0) {
            throw new CommonException(ExceptionCode.COMMUNITY_UPDATE_ERROR);
        }

        log.info("[Owner] QNA 공개/비공개 상태 변경 - oid: {}, flag: {}, by: {}",
                 request.getOid(), request.getFlag(), ao.getMember().getOid());
    }

    /**
     * 공지사항 생성 (Owner 전용)
     */
    @Transactional
    public Integer saveNotice(NoticeSaveReq request, AuthenticationObject ao, HttpServletRequest httpRequest) {
        // IP 주소 설정
        String ipaddress = HttpUtils.getClientIpAddress(httpRequest);
        request.setIpaddress(ipaddress);

        // 인증 정보 설정
        Member currentMember = ao.getMember();
        request.setRegistMemoid(currentMember.getOid());
        request.setId(currentMember.getMemberId());

        // 이름 AES 암호화
        String encryptedName = AesUtils.encrypt(currentMember.getMemberName());
        request.setName(encryptedName);

        // Community 엔티티로 변환
        Community community = request.toEntity();

        // DB에 등록
        int result = ownerCommunityMapper.insertNotice(community);
        if (result == 0) {
            throw new CommonException(ExceptionCode.COMMUNITY_INSERT_ERROR);
        }

        Integer oid = community.getOid();

        // 파일 처리
        if (request.getFiles() != null && !request.getFiles().isEmpty()) {
            List<MultipartFile> validFiles = request.getFiles().stream()
                    .filter(file -> file != null && !file.isEmpty())
                    .limit(5)
                    .toList();

            if (!validFiles.isEmpty()) {
                fileService.saveFile(
                        FileSaveReq.forImageUpload(FileDomain.COMMUNITY, oid),
                        validFiles);
            }
        }

        log.info("[Owner] 공지사항 생성 - oid: {}, title: {}, by: {}",
                 oid, community.getTitle(), ao.getMember().getOid());

        return oid;
    }

    /**
     * 공지사항 수정 (Owner 전용)
     */
    @Transactional
    public void modifyNotice(NoticeModifyReq request, AuthenticationObject ao, HttpServletRequest httpRequest) {
        // 공지사항 존재 확인 (category=1)
        Community existing = ownerCommunityMapper.selectByOid(request.getOid());
        if (existing == null || existing.getCategory() != 1) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // IP 주소 및 수정자 설정
        String ipaddress = HttpUtils.getClientIpAddress(httpRequest);
        request.setIpaddress(ipaddress);
        request.setUpdateMemoid(ao.getMember().getOid());

        // Community 엔티티로 변환
        Community community = request.toEntity();

        // DB 업데이트
        int result = ownerCommunityMapper.updateNotice(community);
        if (result == 0) {
            throw new CommonException(ExceptionCode.COMMUNITY_UPDATE_ERROR);
        }

        // 파일 처리
        handleFileUpdate(request.getOid(), request.getFiles(), request.getDeleteFileIndexes(),
                         community.getTitle());

        log.info("[Owner] 공지사항 수정 - oid: {}, title: {}, by: {}",
                 request.getOid(), community.getTitle(), ao.getMember().getOid());
    }

    /**
     * 공지사항 다중 삭제 (Owner 전용)
     * 성능 개선: IN 쿼리 사용 (loop 제거)
     */
    @Transactional
    public void removeNotices(List<Integer> oids, AuthenticationObject ao) {
        if (oids == null || oids.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_VALUE);
        }

        // 존재하는 공지사항만 필터링 (category=1)
        List<Integer> validOids = oids.stream()
                .filter(oid -> {
                    Community community = ownerCommunityMapper.selectByOid(oid);
                    return community != null && community.getCategory() == 1;
                })
                .toList();

        if (validOids.isEmpty()) {
            log.warn("[Owner] 삭제 가능한 공지사항이 없습니다 - 요청 oids: {}, by: {}", oids.size(), ao.getMember().getOid());
            return;
        }

        // 댓글 일괄 삭제
        for (Integer oid : validOids) {
            replyMapper.deleteRepliesByComId(oid);
        }

        // 파일 삭제 (각각)
        for (Integer oid : validOids) {
            deleteFiles(FileDomain.COMMUNITY, oid);
        }

        // 게시글 일괄 삭제 (IN 쿼리)
        ownerCommunityMapper.deleteNoticesByOids(validOids);

        log.info("[Owner] 공지사항 {} 개 일괄 삭제 완료 - by: {}", validOids.size(), ao.getMember().getOid());
    }

    /**
     * 공지사항 단일 삭제 (Owner 전용)
     */
    @Transactional
    public void removeNotice(Integer oid, AuthenticationObject ao) {
        // 공지사항 존재 확인 (category=1)
        Community community = ownerCommunityMapper.selectByOid(oid);
        if (community == null || community.getCategory() != 1) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // 댓글 삭제 (CASCADE)
        replyMapper.deleteRepliesByComId(oid);

        // 파일 삭제
        try {
            deleteFiles(FileDomain.COMMUNITY, oid);
        } catch (Exception e) {
            log.warn("파일 삭제 실패 (무시됨) - domain: {}, oid: {}", FileDomain.COMMUNITY, oid, e);
        }

        // 게시글 삭제
        ownerCommunityMapper.deleteNotice(oid);

        log.info("[Owner] 공지사항 단일 삭제 - oid: {}, title: {}, by: {}",
                 oid, community.getTitle(), ao.getMember().getOid());
    }

    /**
     * QNA 단일 삭제 (Owner 전용)
     */
    @Transactional
    public void removeQna(Integer oid, AuthenticationObject ao) {
        // QNA 존재 확인 (category=2)
        Community community = ownerCommunityMapper.selectByOid(oid);
        if (community == null || community.getCategory() != 2) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // 댓글 삭제 (CASCADE)
        replyMapper.deleteRepliesByComId(oid);

        // 파일 삭제
        deleteFiles(FileDomain.COMMUNITY, oid);

        // 게시글 삭제
        ownerCommunityMapper.deleteQna(oid);

        log.info("[Owner] QNA 단일 삭제 - oid: {}, title: {}, by: {}",
                 oid, community.getTitle(), ao.getMember().getOid());
    }

    /**
     * QNA 다중 삭제 (Owner 전용)
     * 성능 개선: IN 쿼리 사용
     */
    @Transactional
    public void removeQnas(List<Integer> oids, AuthenticationObject ao) {
        if (oids == null || oids.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_VALUE);
        }

        // 존재하는 QNA만 필터링 (category=2)
        List<Integer> validOids = oids.stream()
                .filter(oid -> {
                    Community community = ownerCommunityMapper.selectByOid(oid);
                    return community != null && community.getCategory() == 2;
                })
                .toList();

        if (validOids.isEmpty()) {
            log.warn("[Owner] 삭제 가능한 QNA가 없습니다 - 요청 oids: {}, by: {}", oids.size(), ao.getMember().getOid());
            return;
        }

        // 댓글 일괄 삭제
        for (Integer oid : validOids) {
            replyMapper.deleteRepliesByComId(oid);
        }

        // 파일 삭제 (각각)
        for (Integer oid : validOids) {
            deleteFiles(FileDomain.COMMUNITY, oid);
        }

        // 게시글 일괄 삭제 (IN 쿼리)
        ownerCommunityMapper.deleteQnasByOids(validOids);

        log.info("[Owner] QNA {} 개 일괄 삭제 완료 - by: {}", validOids.size(), ao.getMember().getOid());
    }

    /**
     * 파일 업데이트 처리
     */
    private void handleFileUpdate(Integer oid, List<MultipartFile> newFiles, List<Integer> deleteIndexes, String title) {
        // 삭제할 파일 처리
        if (deleteIndexes != null && !deleteIndexes.isEmpty()) {
            List<FileRes> existingFiles = fileService.fileList(
                    FileReq.forImageList(FileDomain.COMMUNITY, oid));

            for (Integer index : deleteIndexes) {
                if (index > 0 && index <= existingFiles.size()) {
                    FileRes fileToDelete = existingFiles.get(index - 1);
                    fileService.removeFile(FileDomain.COMMUNITY, fileToDelete.getOid());
                }
            }
        }

        // 추가할 파일 처리
        if (newFiles != null && !newFiles.isEmpty()) {
            List<FileRes> currentFiles = fileService.fileList(
                    FileReq.forImageList(FileDomain.COMMUNITY, oid));
            int currentFileCount = currentFiles.size();

            int availableSlots = Math.max(0, 5 - currentFileCount);
            if (availableSlots > 0) {
                List<MultipartFile> validFiles = newFiles.stream()
                        .filter(file -> file != null && !file.isEmpty())
                        .limit(availableSlots)
                        .toList();

                if (!validFiles.isEmpty()) {
                    fileService.saveFile(
                            FileSaveReq.forImageUpload(FileDomain.COMMUNITY, oid),
                            validFiles);
                }
            }
        }
    }

    /**
     * 파일 삭제 처리
     * 게시글에 연결된 모든 파일을 삭제합니다.
     */
    private void deleteFiles(FileDomain domain, Integer oid) {
        try {
            List<FileRes> files = fileService.fileList(
                    FileReq.forImageList(domain, oid));
            for (FileRes file : files) {
                fileService.removeFile(domain, file.getOid());
            }
        } catch (Exception e) {
            log.warn("파일 삭제 실패 (무시됨) - domain: {}, oid: {}", domain, oid, e);
        }
    }
}
