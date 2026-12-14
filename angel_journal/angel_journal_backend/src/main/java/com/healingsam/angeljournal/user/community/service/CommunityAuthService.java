package com.healingsam.angeljournal.user.community.service;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.community.mapper.CommunityMapper;
import com.healingsam.angeljournal.user.community.reply.mapper.ReplyMapper;
import com.healingsam.angeljournal.user.domain.Community;
import com.healingsam.angeljournal.user.domain.Reply;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

/**
 * 커뮤니티 모듈 권한 체크 전용 서비스
 * @PreAuthorize SpEL 표현식에서 사용
 */
@Service("communityAuthService")
@RequiredArgsConstructor
public class CommunityAuthService {

    private final CommunityMapper communityMapper;
    private final ReplyMapper replyMapper;
    private final AuthUtils authUtils;

    /**
     * 게시글 수정 권한 확인
     * - 본인만 가능 (Owner는 /api/owner/community 엔드포인트 사용)
     * @param oid 게시글 OID
     * @return 권한 여부
     */
    public boolean canModifyCommunity(Integer oid) {

        if (authUtils.isOwner()) {
            return true;
        }

        // 본인 확인
        Integer currentMemberOid = getCurrentMemberOid();
        if (currentMemberOid == null) {
            return false;
        }

        Community community = communityMapper.selectByOid(oid);
        if (community == null) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        return community.getRegistMemoid().equals(currentMemberOid);
    }

    /**
     * 게시글 삭제 권한 확인
     * - 본인만 가능 (Owner는 /api/owner/community 엔드포인트 사용)
     * @param oid 게시글 OID
     * @return 권한 여부
     */
    public boolean canDeleteCommunity(Integer oid) {
        // 수정 권한과 동일
        return canModifyCommunity(oid);
    }

    /**
     * 게시글 다중 삭제 권한 확인
     * - 모든 게시글에 대해 삭제 권한이 있어야 함
     * @param oids 게시글 OID 리스트
     * @return 권한 여부
     */
    public boolean canDeleteAllCommunities(java.util.List<Integer> oids) {
        if (oids == null || oids.isEmpty()) {
            return false;
        }

        // 모든 게시글에 대해 삭제 권한이 있는지 확인
        for (Integer oid : oids) {
            if (!canDeleteCommunity(oid)) {
                return false;
            }
        }
        return true;
    }

    /**
     * 댓글 수정 권한 확인
     * - 댓글 작성자
     * - 게시글 작성자
     * - 관리자(Admin 또는 Owner)
     * @param replyOid 댓글 OID
     * @return 권한 여부
     */
    public boolean canModifyReply(Integer replyOid) {
        // 관리자는 모든 댓글 수정 가능
        if (authUtils.isOwner()) {
            return true;
        }

        Integer currentMemberOid = getCurrentMemberOid();
        if (currentMemberOid == null) {
            return false;
        }

        Reply reply = replyMapper.selectByOid(replyOid);
        if (reply == null) {
            throw new CommonException(ExceptionCode.REPLY_NOT_FOUND);
        }

        // 댓글 작성자 확인
        if (reply.getRegistMemoid().equals(currentMemberOid)) {
            return true;
        }

        // 게시글 작성자 확인
        Community community = communityMapper.selectByOid(reply.getComId());
        if (community == null) {
            throw new CommonException(ExceptionCode.COMMUNITY_NOT_FOUND);
        }

        return community.getRegistMemoid().equals(currentMemberOid);
    }

    /**
     * 댓글 삭제 권한 확인
     * - 댓글 작성자
     * - 게시글 작성자
     * - 관리자(Admin 또는 Owner)
     * @param replyOid 댓글 OID
     * @return 권한 여부
     */
    public boolean canDeleteReply(Integer replyOid) {
        // 수정 권한과 동일
        return canModifyReply(replyOid);
    }

    /**
     * 현재 로그인한 사용자의 Member OID 조회
     * @return Member OID, 비로그인 시 null
     */
    private Integer getCurrentMemberOid() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            return null;
        }

        Object principal = authentication.getPrincipal();
        if (principal instanceof AuthenticationObject) {
            AuthenticationObject ao = (AuthenticationObject) principal;
            return ao.getMember() != null ? ao.getMember().getOid() : null;
        }

        return null;
    }
}
