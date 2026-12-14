package com.healingsam.angeljournal.user.community.service;

import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.common.utils.AesUtils;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.CommunityPopupMetaUtils;
import com.healingsam.angeljournal.common.utils.HttpUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.common.utils.tenant.CustomRoutingDataSource;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.community.dto.req.QnaListReq;
import com.healingsam.angeljournal.user.community.dto.req.QnaSaveReq;
import com.healingsam.angeljournal.user.community.dto.req.QnaModifyReq;
import com.healingsam.angeljournal.user.community.dto.req.NoticeListReq;
import com.healingsam.angeljournal.user.community.dto.res.CommunityPostRes;
import com.healingsam.angeljournal.user.community.dto.res.QnaListRes;
import com.healingsam.angeljournal.user.community.dto.res.QnaListWrapperRes;
import com.healingsam.angeljournal.user.community.dto.res.QnaDetailRes;
import com.healingsam.angeljournal.user.community.dto.res.NoticeListRes;
import com.healingsam.angeljournal.user.community.dto.res.NoticeListWrapperRes;
import com.healingsam.angeljournal.user.community.dto.res.PopupNoticeRes;
import com.healingsam.angeljournal.user.community.dto.res.NoticeDetailRes;
import com.healingsam.angeljournal.user.community.enums.CommunityType;
import com.healingsam.angeljournal.user.community.mapper.CommunityMapper;
import com.healingsam.angeljournal.user.community.reply.dto.res.ReplyListRes;
import com.healingsam.angeljournal.user.community.reply.mapper.ReplyMapper;
import com.healingsam.angeljournal.user.community.reply.service.ReplyService;
import com.healingsam.angeljournal.user.member.dto.res.AuthorInfo;
import com.healingsam.angeljournal.user.domain.Community;
import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import com.healingsam.angeljournal.user.member.service.MemberService;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.file.dto.req.FileReq;
import com.healingsam.angeljournal.user.file.dto.req.FileSaveReq;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileType;
import com.healingsam.angeljournal.user.file.service.FileService;
import com.healingsam.angeljournal.user.verification.sms.client.IcodeSmsClient;
import com.healingsam.angeljournal.common.utils.SmsUtils;
import jakarta.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Comparator;
import java.util.stream.IntStream;

@Slf4j
@Service
@RequiredArgsConstructor
public class CommunityService {

    private final CommunityMapper communityMapper;
    private final ReplyService replyService;
    private final ReplyMapper replyMapper;
    private final FileService fileService;
    private final AuthUtils authUtils;
    private final MemberService memberService;
    private final MemberMapper memberMapper;
    private final IcodeSmsClient icodeSmsClient;
    private final CacheManager cacheManager;

    @Value("${spring.profiles.active:}")
    private String activeProfile;

    // 커뮤니티 최근 게시글 요약 조회 (캐싱 적용: 5분)
    @Cacheable(value = "communityTop", key = "#type.name() + '_' + #limit", unless = "#result == null || #result.isEmpty()")
    public List<CommunityPostRes> findCommunityPostTop(int limit, CommunityType type) {

        CustomRoutingDataSource.clear();
        List<Community> communities = communityMapper.selectCommunitySummaryTop(limit, type);

        return communities.stream()
                .map(CommunityPostRes::from)
                .toList();
    }

    // ========== 공지사항 (Notice) 메서드 ==========

    /**
     * 공지사항 목록 조회 (페이지네이션)
     */
    public List<NoticeListRes> findNoticeList(
            NoticeListReq request,
            PaginationReq paginationReq,
            AuthenticationObject ao
    ) {
        Integer currentMemberOid = ao != null && ao.getMember() != null ? ao.getMember().getOid() : null;
        boolean isOwner = authUtils.isOwner();

        // 일반 사용자는 공개 글만 조회 가능
        if (!isOwner && !"1".equals(request.getFlag())) {
            request.setFlag("1");
        }

        // 공지사항 목록 조회 (직접 NoticeListRes 반환)
        List<NoticeListRes> results = communityMapper.selectNoticeList(request, paginationReq, currentMemberOid);

        // 조회된 결과에 대해 복호화 및 처리
        return results.stream()
                .map(res -> {
                    // 작성자 이름 복호화 및 마스킹 처리
                    res.setName(decryptName(res.getName(), res.getOid()));
                    applyPopupMeta(res);

//                    // 일반 사용자이고 본인 글이 아니면 마스킹 적용
//                    if (shouldMaskName(ao, res.getIsMine())) {
//                        res.setName(StringProcessingUtils.maskName(res.getName()));
//                        res.setId(StringProcessingUtils.maskId(res.getId()));
//                    }
//
//                    // OWNER에게만 작성자 상세 정보 제공
//                    if (hasAuthority) {
//                        AuthorInfo authorInfo = memberService.findAuthorInfo(res.getRegistMemoid());
//                        res.setAuthor(authorInfo);
//                    }

                    return res;
                })
                .toList();
    }

    /**
     * 공지사항 목록 조회 래퍼 (페이지 정보 포함)
     */
    public NoticeListWrapperRes findNoticeListWithPagination(
            NoticeListReq request,
            PaginationReq paginationReq,
            AuthenticationObject ao
    ) {
        List<NoticeListRes> data = findNoticeList(request, paginationReq, ao);
        int totalCount = communityMapper.countNoticeList(request);

        Integer currentPage = paginationReq.getPageNo() != null ? paginationReq.getPageNo() : 1;
        Integer totalPages = 1;
        if (paginationReq.getLimit() != null && paginationReq.getLimit() > 0) {
            totalPages = (int) Math.ceil((double) totalCount / paginationReq.getLimit());
            totalPages = Math.max(totalPages, 1);
        }

        return NoticeListWrapperRes.builder()
                .data(data)
                .totalCount(totalCount)
                .currentPage(currentPage)
                .totalPages(totalPages)
                .build();
    }

    /**
     * 공지사항 상세 조회 (조회수 증가)
     */
    @Transactional
    public NoticeDetailRes findNoticeDetail(Integer oid, AuthenticationObject ao) {
        Integer currentMemberOid = ao != null && ao.getMember() != null ? ao.getMember().getOid() : null;

        // 조회수 증가
        communityMapper.updateHit(oid);

        // 공지사항 상세 조회 (직접 NoticeDetailRes 반환)
        NoticeDetailRes result = communityMapper.selectNoticeDetail(oid, currentMemberOid);
        if (result == null) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // 작성자 이름 복호화
        result.setName(decryptName(result.getName(), oid));
        applyPopupMeta(result);

        // 일반 사용자이고 본인 글이 아니면 마스킹 적용
        if (StringProcessingUtils.shouldMaskForPrivacy(ao, result.getIsMine())) {
            result.setName(StringProcessingUtils.maskName(result.getName()));
            result.setId(StringProcessingUtils.maskId(result.getId()));
        }

        // 파일 정보 설정 (FileService 사용)
        List<FileRes> fileList = fileService.fileList(
                FileReq.forImageList(FileDomain.COMMUNITY, oid));
        result.setFiles(IntStream.range(0, fileList.size())
                .mapToObj(i -> NoticeDetailRes.FileInfo.from(fileList.get(i), i + 1))
                .toList());

        // 댓글 목록 조회 (계층 구조 포함)
        List<ReplyListRes> replies = replyService.findReplyList(oid, ao);
        result.setReplies(replies);

        // OWNER에게만 작성자 상세 정보 제공
        boolean hasAuthority = authUtils.isOwner() | authUtils.isAdmin();
        if (hasAuthority) {
            AuthorInfo authorInfo = memberService.findAuthorInfo(result.getRegistMemoid());
            result.setAuthor(authorInfo);
        }

        return result;
    }

    public List<PopupNoticeRes> findPopupNoticeList() {
        LocalDateTime now = LocalDateTime.now();
        return communityMapper.selectNoticePopupCandidates().stream()
            .filter(res -> CommunityPopupMetaUtils.parse(res.getContentTemp()).isActiveAt(now))
            .map(res -> {
                CommunityPopupMetaUtils.PopupMeta meta =
                    CommunityPopupMetaUtils.parse(res.getContentTemp());
                res.setPopupPriority(meta.getPopupPriority());
                return res;
            })
            .sorted(Comparator
                .comparing((PopupNoticeRes p) -> p.getPopupPriority() == null ? 999 : p.getPopupPriority())
                .thenComparing(PopupNoticeRes::getRegistDt, Comparator.nullsLast(Comparator.reverseOrder())))
            .toList();
    }

    // ========== QnA 메서드 ==========

    /**
     * QnA 목록 조회 (페이지네이션) - 성능 최적화: 배치 조회 및 캐싱
     */
    public List<QnaListRes> findQnaList(
            QnaListReq request,
            PaginationReq paginationReq,
            AuthenticationObject ao
    ) {
        Integer currentMemberOid = ao != null && ao.getMember() != null ? ao.getMember().getOid() : null;
        boolean isOwner = authUtils.isOwner();

        // QnA 목록 조회 (직접 QnaListRes 반환)
        List<QnaListRes> results = communityMapper.selectQnaList(request, paginationReq, currentMemberOid, isOwner);

        // OWNER 권한 확인
        boolean hasAuthority = authUtils.isOwner() | authUtils.isAdmin();

        // 작성자 정보 배치 조회 (N+1 문제 해결: 각 행마다 조회하던 것을 한 번에 조회)
        java.util.Map<Integer, AuthorInfo> authorInfoMap = new java.util.HashMap<>();
        if (hasAuthority && !results.isEmpty()) {
            java.util.Set<Integer> memberOids = results.stream()
                .map(QnaListRes::getRegistMemoid)
                .filter(oid -> oid != null)
                .collect(java.util.stream.Collectors.toSet());
            try {
                authorInfoMap.putAll(memberService.findAuthorInfoMap(memberOids));
            } catch (Exception e) {
                log.warn("작성자 정보 일괄 조회 실패 - memberOids size: {}", memberOids.size(), e);
            }
        }

        // 조회된 결과에 대해 복호화 및 처리
        return results.stream()
                .map(res -> {
                    // 작성자 이름 복호화 및 마스킹 처리
                    res.setName(decryptName(res.getName(), res.getOid()));

//                    // 일반 사용자이고 본인 글이 아니면 마스킹 적용
//                    if (shouldMaskName(ao, res.getIsMine())) {
//                        res.setName(StringProcessingUtils.maskName(res.getName()));
//                        res.setId(StringProcessingUtils.maskId(res.getId()));
//                    }
//
                    // OWNER, ADMIN에게만 작성자 상세 정보 제공 (배치 조회 결과 사용)
                    if (hasAuthority && res.getRegistMemoid() != null) {
                        AuthorInfo authorInfo = authorInfoMap.get(res.getRegistMemoid());
                        if (authorInfo != null) {
                            res.setAuthor(authorInfo);
                        }
                    }

                    return res;
                })
                .toList();
    }

    /**
     * QnA 목록 조회 래퍼 (페이지 정보 포함)
     */
    public QnaListWrapperRes findQnaListWithPagination(
            QnaListReq request,
            PaginationReq paginationReq,
            AuthenticationObject ao
    ) {
        List<QnaListRes> data = findQnaList(request, paginationReq, ao);

        Integer currentMemberOid = ao != null && ao.getMember() != null ? ao.getMember().getOid() : null;
        boolean isOwner = authUtils.isOwner();
        int totalCount = communityMapper.countQnaList(request, currentMemberOid, isOwner);

        Integer currentPage = paginationReq.getPageNo() != null ? paginationReq.getPageNo() : 1;
        Integer totalPages = 1;
        if (paginationReq.getLimit() != null && paginationReq.getLimit() > 0) {
            totalPages = (int) Math.ceil((double) totalCount / paginationReq.getLimit());
            totalPages = Math.max(totalPages, 1);
        }

        return QnaListWrapperRes.builder()
                .data(data)
                .totalCount(totalCount)
                .currentPage(currentPage)
                .totalPages(totalPages)
                .build();
    }

    /**
     * QnA 상세 조회 (조회수 증가)
     */
    @Transactional
    public QnaDetailRes findQnaDetail(Integer oid, AuthenticationObject ao) {
        Integer currentMemberOid = ao != null && ao.getMember() != null ? ao.getMember().getOid() : null;

        // 조회수 증가
        communityMapper.updateHit(oid);

        // Q&A 상세 조회 (직접 QnaDetailRes 반환)
        QnaDetailRes result = communityMapper.selectQnaDetail(oid, currentMemberOid);
        if (result == null) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

            // 작성자 이름 복호화
            result.setName(decryptName(result.getName(), oid));

            // 일반 사용자이고 본인 글이 아니면 마스킹 적용
            if (StringProcessingUtils.shouldMaskForPrivacy(ao, result.getIsMine())) {
                result.setName(StringProcessingUtils.maskName(result.getName()));
                result.setId(StringProcessingUtils.maskId(result.getId()));
            }

        // 파일 정보 설정 (FileService 사용)
        List<FileRes> fileList = fileService.fileList(
                FileReq.forImageList(FileDomain.COMMUNITY, oid));
        result.setFiles(IntStream.range(0, fileList.size())
                .mapToObj(i -> QnaDetailRes.FileInfo.from(fileList.get(i), i + 1))
                .toList());

        // 댓글 목록 조회 (계층 구조 포함)
        List<ReplyListRes> replies = replyService.findReplyList(oid, ao);
        result.setReplies(replies);

        // OWNER에게만 작성자 상세 정보 제공
        boolean hasAuthority = authUtils.isOwner();
        if (hasAuthority) {
            AuthorInfo authorInfo = memberService.findAuthorInfo(result.getRegistMemoid());
            result.setAuthor(authorInfo);
        }

        return result;
    }

    /**
     * QnA 게시글 생성
     * category는 자동으로 2(QnA)로 설정됨
     */
    @Transactional
    public Integer saveQna(QnaSaveReq request, AuthenticationObject ao, HttpServletRequest httpRequest) {
        Member currentMember = ao.getMember();

        // 요청 정보 설정
        request.setId(currentMember.getMemberId());
        request.setName(currentMember.getMemberName());
        request.setRegistMemoid(currentMember.getOid());
        request.setIpaddress(HttpUtils.getClientIpAddress(httpRequest));

        // Community 엔티티 생성 (category = 2로 자동 설정)
        Community community = request.toEntity();

        // 작성자 이름 암호화 (AES)
        if (community.getName() != null) {
            community.setName(AesUtils.encrypt(community.getName()));
        }

        // DB 저장 (파일 업로드 전에 먼저 저장하여 OID 생성)
        int result = communityMapper.insertCommunity(community);
        if (result == 0) {
            throw new CommonException(ExceptionCode.COMMUNITY_INSERT_ERROR);
        }

        // 파일 업로드 처리 (FileService 사용)
        if (request.getFiles() != null && !request.getFiles().isEmpty()) {
            List<MultipartFile> validFiles = request.getFiles().stream()
                    .filter(file -> file != null && !file.isEmpty())
                    .limit(5) // 최대 5개
                    .toList();

            if (!validFiles.isEmpty()) {
                fileService.saveFile(
                        FileSaveReq.forImageUpload(FileDomain.COMMUNITY, community.getOid()),
                        validFiles);
            }
        }

        // QNA 등록 시 시스템 관리자 SMS 알림 발송
        try {
            sendQnaNotificationToOwners(community.getOid(), community.getTitle(), currentMember.getMemberName());
        } catch (Exception e) {
            // 알림 실패해도 QNA 등록은 성공 처리
            log.error("QNA 관리자 알림 발송 실패 - communityOid: {}", community.getOid(), e);
        }

        // QnA 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictQnaListCache();

        log.info("QNA 게시글 생성 완료 - oid: {}, memberId: {}", community.getOid(), currentMember.getMemberId());
        return community.getOid();
    }

    /**
     * QnA 게시글 수정
     * 권한 체크는 Controller에서 완료됨
     */
    @Transactional
    public void modifyQna(QnaModifyReq request, AuthenticationObject ao, HttpServletRequest httpRequest) {
        Community existing = communityMapper.selectByOid(request.getOid());
        if (existing == null || existing.getCategory() != 2) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // 요청 정보 설정
        request.setUpdateMemoid(ao.getMember().getOid());
        request.setIpaddress(HttpUtils.getClientIpAddress(httpRequest));

        // 파일 삭제: OID 우선(순번 오류·목록 필터와 무관), 없으면 인덱스(1-based)
        if (request.getDeleteFileOids() != null && !request.getDeleteFileOids().isEmpty()) {
            for (Integer fileOid : request.getDeleteFileOids()) {
                if (fileOid != null) {
                    fileService.removeFileIfBelongsToParent(
                            FileDomain.COMMUNITY, request.getOid(), fileOid);
                }
            }
        } else if (request.getDeleteFileIndexes() != null && !request.getDeleteFileIndexes().isEmpty()) {
            List<FileRes> existingFiles = fileService.fileList(
                    FileReq.forImageList(FileDomain.COMMUNITY, request.getOid()));
            for (Integer index : request.getDeleteFileIndexes()) {
                if (index > 0 && index <= existingFiles.size()) {
                    FileRes fileToDelete = existingFiles.get(index - 1);
                    fileService.removeFile(FileDomain.COMMUNITY, fileToDelete.getOid());
                }
            }
        }

        // 파일 추가 처리 (FileService 사용)
        if (request.getFiles() != null && !request.getFiles().isEmpty()) {
            // DB 행 개수 기준 슬롯 (fileList는 디스크 로드 실패 시 행을 빼서 개수가 부정확할 수 있음)
            int currentFileCount = fileService.countFilesByParent(
                    FileDomain.COMMUNITY, request.getOid(), FileType.IMAGE);

            // 최대 5개까지만 추가
            int availableSlots = Math.max(0, 5 - currentFileCount);
            if (availableSlots > 0) {
                List<MultipartFile> validFiles = request.getFiles().stream()
                        .filter(file -> file != null && !file.isEmpty())
                        .limit(availableSlots)
                        .toList();

                if (!validFiles.isEmpty()) {
                    fileService.saveFile(
                            FileSaveReq.forImageUpload(FileDomain.COMMUNITY, request.getOid()),
                            validFiles);
                }
            }
        }

        // DB 업데이트
        Community updateData = Community.builder()
                .oid(request.getOid())
                .title(request.getTitle())
                .content(request.getContent())
                .video(request.getVideo())
                .flag(request.getFlag())
                .method(request.getMethod())
                .updateMemoid(request.getUpdateMemoid())
                .build();

        int result = communityMapper.updateCommunity(updateData);
        if (result == 0) {
            throw new CommonException(ExceptionCode.COMMUNITY_UPDATE_ERROR);
        }

        // QnA 목록 캐시 무효화 (기존 캐시 역직렬화 오류 방지를 위해 직접 처리)
        evictQnaListCache();

        log.info("QNA 게시글 수정 완료 - oid: {}", request.getOid());
    }

    /**
     * QnA 게시글 삭제
     * 권한 체크는 Controller에서 완료됨
     */
    @Transactional
    public void removeQna(Integer oid, AuthenticationObject ao) {
        // QnA 존재 확인 (category=2)
        Community community = communityMapper.selectByOid(oid);
        if (community == null || community.getCategory() != 2) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        // 댓글 삭제 (CASCADE)
        replyMapper.deleteRepliesByComId(oid);

        // 파일 삭제
        try {
            List<FileRes> files = fileService.fileList(
                    FileReq.forImageList(FileDomain.COMMUNITY, oid));
            for (FileRes file : files) {
                fileService.removeFile(FileDomain.COMMUNITY, file.getOid());
            }
        } catch (Exception e) {
            log.warn("파일 삭제 실패 (무시됨) - domain: {}, oid: {}", FileDomain.COMMUNITY, oid, e);
        }

        // 게시글 삭제
        int result = communityMapper.deleteCommunity(oid);
        if (result == 0) {
            throw new CommonException(ExceptionCode.COMMUNITY_DELETE_ERROR);
        }

        // QnA 목록 캐시 무효화
        evictQnaListCache();

        log.info("QNA 게시글 삭제 완료 - oid: {}, title: {}, by: {}",
                 oid, community.getTitle(), ao.getMember().getOid());
    }

    // ========== Private Helper Methods ==========

    /**
     * QnA 목록 캐시 무효화
     * 기존 캐시 역직렬화 오류 방지를 위해 CacheManager를 직접 사용
     */
    private void evictQnaListCache() {
        try {
            var cache = cacheManager.getCache("qnaList");
            if (cache != null) {
                cache.clear();
                log.debug("QnA 목록 캐시 무효화 완료");
            }
        } catch (Exception e) {
            // 캐시 무효화 실패해도 계속 진행 (기존 캐시가 없거나 오류가 있어도 무시)
            log.warn("QnA 목록 캐시 무효화 중 오류 발생 (무시 가능)", e);
        }
    }

    /**
     * AES 암호화된 이름 복호화
     *
     * @param encryptedName 암호화된 이름 (HEX 문자열)
     * @param oid 게시글 OID (로그용)
     * @return 복호화된 이름, 실패 시 "알 수 없음"
     */
    private String decryptName(String encryptedName, Integer oid) {
        if (encryptedName == null || encryptedName.isEmpty()) {
            return encryptedName;
        }

        try {
            return AesUtils.decrypt(encryptedName);
        } catch (Exception e) {
            log.error("이름 복호화 실패 - oid: {}, error: {}", oid, e.getMessage());
            return "알 수 없음";
        }
    }

    private void applyPopupMeta(NoticeListRes res) {
        CommunityPopupMetaUtils.PopupMeta meta = CommunityPopupMetaUtils.parse(res.getContentTemp());
        res.setPopupYn(meta.getPopupYn());
        res.setPopupStartAt(meta.getPopupStartAt());
        res.setPopupEndAt(meta.getPopupEndAt());
        res.setPopupPriority(meta.getPopupPriority());
    }

    private void applyPopupMeta(NoticeDetailRes res) {
        CommunityPopupMetaUtils.PopupMeta meta = CommunityPopupMetaUtils.parse(res.getContentTemp());
        res.setPopupYn(meta.getPopupYn());
        res.setPopupStartAt(meta.getPopupStartAt());
        res.setPopupEndAt(meta.getPopupEndAt());
        res.setPopupPriority(meta.getPopupPriority());
    }

    /**
     * QNA 등록 시 시스템 관리자들에게 SMS 알림 발송
     *
     * 시스템 관리자(admin_yn='Y')들에게 새로운 Q&A 등록 사실을 알립니다.
     * 알림 실패는 QNA 등록 성공에 영향을 주지 않습니다.
     *
     * @param communityOid QNA 게시글 OID
     * @param title QNA 제목
     * @param writerName 작성자 이름
     */
    private void sendQnaNotificationToOwners(Integer communityOid, String title, String writerName) {

        // 운영 환경이 아니면, 전송 안함
        if (!activeProfile.equals("prod")) {
            return;
        }

        // 1. 시스템 관리자 목록 조회
        List<Member> admins = memberMapper.selectSystemAdmins();

        if (admins.isEmpty()) {
            log.warn("시스템 관리자가 없습니다");
            return;
        }

        // 2. SMS 메시지 구성
        String truncatedTitle = title.length() > 20 ? title.substring(0, 20) + "..." : title;
        String message = String.format(
            "[천사일지] 새로운 Q&A가 등록되었습니다.\n작성자: %s\n제목: %s",
            writerName, truncatedTitle
        );

        log.info("QNA 등록 알림 발송 시작 - communityOid: {}, 관리자 수: {}", communityOid, admins.size());

        // 3. 각 관리자에게 SMS 발송
        int successCount = 0;
        int failCount = 0;

        for (Member admin : admins) {
            String phoneNumber = admin.getTel();

            if (phoneNumber == null || phoneNumber.isBlank()) {
                log.warn("관리자 전화번호 없음 - memberOid: {}", admin.getOid());
                failCount++;
                continue;
            }

            try {
                IcodeSmsClient.SmsResponse response = icodeSmsClient.sendSms(phoneNumber, message, "", null);

                if (response.isSuccess()) {
                    successCount++;
                    log.info("QNA 알림 SMS 발송 성공 - memberOid: {}, phone: {}",
                             admin.getOid(), SmsUtils.maskPhoneNumber(phoneNumber));
                } else {
                    failCount++;
                    log.error("QNA 알림 SMS 발송 실패 - memberOid: {}, phone: {}, resultCode: {}",
                              admin.getOid(), SmsUtils.maskPhoneNumber(phoneNumber), response.getResultCode());
                }
            } catch (Exception e) {
                failCount++;
                log.error("QNA 알림 SMS 발송 예외 - memberOid: {}, phone: {}",
                          admin.getOid(), SmsUtils.maskPhoneNumber(phoneNumber), e);
                // 실패해도 다음 관리자에게 계속 발송
            }
        }

        log.info("QNA 알림 발송 완료 - communityOid: {}, 성공: {}, 실패: {}",
                 communityOid, successCount, failCount);
    }
}
