package com.material.member.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

import com.material.common.exception.CommonExceptions;
import com.material.common.permission.SitePermissionUtil;
import com.material.common.permission.SitePermissionsRes;
import com.material.member.dto.req.*;
import com.material.member.enums.MemberStatus;
import com.material.site.mapper.SiteMapper;
import com.material.team.mapper.TeamMapper;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.material.member.dto.res.BulkUpdMemberExposureRes;
import com.material.member.dto.res.GetMemberCountRes;
import com.material.member.dto.res.GetMemberRes;
import com.material.member.mapper.MemberMapper;
import com.material.user.auth.dto.res.LoginRes;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import static com.material.common.exception.enums.ExceptionEnum.*;
import static com.material.member.enums.Level.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class MemberService {

    private final MemberMapper memberMapper;
    private final SiteMapper siteMapper;
    private final TeamMapper teamMapper;

    public GetMemberCountRes getMemberList(GetMemberReq req) {
    	
    	Integer totalCount = memberMapper.getMemberListCount(req);
        List<GetMemberRes> list = memberMapper.getMemberList(req);
        
        return GetMemberCountRes.builder()
                .totalCount(totalCount)
                .list(list)
                .build();
    }

    public GetMemberRes getMemberDetail(Long id, GetMemberDetailReq req) {
        return memberMapper.getMemberDetail(id.toString(), req.getSiteId(), req.getTeamId());
    }

//    @Transactional
//    public GetMemberRes createMember(SetMemberReq req) {
//        memberMapper.insertMember(req);
//        return memberMapper.getMemberDetail(req.getMemberId());
//    }

    @Transactional
    public GetMemberRes updateMember(Long id, UpdMemberReq req) {
        memberMapper.updateMember(id, req);
        return memberMapper.getMemberDetail(id.toString(), req.getSiteId(), req.getTeamId());
    }

    @Transactional
    public GetMemberRes updateStatusMember(LoginRes user, Long id, UpdStatusMemberReq req) {
        System.out.println(req.getStatus());
        memberMapper.updateStatusMember(user, id, req);
        return memberMapper.getMemberDetail(id.toString(), req.getSiteId(), req.getTeamId());
    }

    @Transactional
    public Boolean updateRole(LoginRes user, UpdMemberRoleReq req) {
        String userRole = memberMapper.getMemberRoleInThisSite(user.getUid(), req.getSiteId());
        if(userRole == null) {
            log.warn("권한 수정 에러 : 해당 현장에서 부여된 레벨이 없음 - user : {}, req : {}", user, req);
            throw new CommonExceptions(SITE_ACCESS_DENIED);
        }
        if(Objects.equals(userRole, LEVEL2.getLevel())) {
            if(req.getRole().equals(LEVEL1.getLevel())) {
                log.warn("권한 수정 에러[updateRole] : {} 자신보다 높은 권한을 가진 유저의 레벨을 조작할 수 없음 - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}",  ACCESS_DENIED.getMessage(), LocalDateTime.now(), user, req, userRole);
                throw new CommonExceptions(ACCESS_DENIED);
            }
        }
        if(Objects.equals(userRole, LEVEL3.getLevel())) {
            if(req.getRole().equals(LEVEL1.getLevel()) || req.getRole().equals(LEVEL2.getLevel())) {
                log.warn("권한 수정 에러[updateRole] : {} 자신보다 높은 권한을 가진 유저의 레벨을 조작할 수 없음 - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}", ACCESS_DENIED.getMessage(), LocalDateTime.now(), user, req, userRole);
                throw new CommonExceptions(ACCESS_DENIED);
            }
        }

        if(Objects.equals(userRole, LEVEL4.getLevel())) {
            if(req.getRole().equals(LEVEL1.getLevel()) || req.getRole().equals(LEVEL2.getLevel()) || req.getRole().equals(LEVEL3.getLevel())) {
                log.warn("권한 수정 에러[updateRole] : {} 자신보다 높은 권한을 가진 유저의 레벨을 조작할 수 없음 - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}", ACCESS_DENIED.getMessage(), LocalDateTime.now(), user, req, userRole);
                throw new CommonExceptions(ACCESS_DENIED);
            }
        }

        if(req.getRole().equals(LEVEL3.getLevel()) || req.getRole().equals(LEVEL4.getLevel())) {
            teamMapper.deleteAccountTeam(req.getUid(), req.getSiteId());
            String targetOldRole = memberMapper.getMemberRoleInThisSite(req.getUid(), req.getSiteId());
            SitePermissionsRes stored = SitePermissionUtil.resolveStoredForUpdate(
                    req.getRole(),
                    targetOldRole,
                    req.getCanViewPrice()
            );
            int updCount = siteMapper.updateMemberSiteRole(
                    req.getUid(),
                    req.getSiteId(),
                    req.getRole(),
                    MemberStatus.APPROVED.getStatusCode(),
                    req.getJob(),
                    user.getUid(),
                    stored.isViewPrice()
            );
            if(updCount <= 0) {
                siteMapper.addAccountSite(
                        req.getUid(),
                        req.getSiteId(),
                        req.getJob(),
                        req.getRole(),
                        MemberStatus.APPROVED.getStatusCode(),
                        user.getUid(),
                        stored.isViewPrice()
                );
            }
        }
        if(req.getRole().equals(LEVEL5.getLevel())) {
            if(req.getTeamId() == null) {
                log.warn("권한 수정 에러[updateRole] : {} (팀 ID가 누락되었습니다.) - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}",  MISSING_REQUIRED_FIELD.getMessage(), LocalDateTime.now() ,user, req, userRole);
                throw new CommonExceptions(MISSING_REQUIRED_FIELD);
            }
            if(!teamMapper.getSiteId(req.getTeamId()).equals(req.getSiteId())) {
                log.warn("권한 수정 에러[updateRole] : {} (고르려는 팀과 현장이 매칭이 되지 않습니다.) - 시간 : {}, user : {}, req : {}, 유저의 레벨 : {}", SITE_HAS_NOT_THIS_TEAM.getMessage(), LocalDateTime.now(), user, req);
                throw new CommonExceptions(SITE_HAS_NOT_THIS_TEAM);
            }
            String targetOldRole = memberMapper.getMemberRoleInThisSite(req.getUid(), req.getSiteId());
            SitePermissionsRes stored = SitePermissionUtil.resolveStoredForUpdate(
                    req.getRole(),
                    targetOldRole,
                    req.getCanViewPrice()
            );
            // 팀원 전환 시 account_site 잔존하면 mypage 에 팀명 없는 행이 먼저 잡혀 요청팀이 null 이 됨
            siteMapper.deleteAccountSite(req.getUid(), req.getSiteId());
            int updCount = teamMapper.updateAccountTeam(
                    req.getUid(),
                    req.getSiteId(),
                    req.getTeamId(),
                    MemberStatus.APPROVED.getStatusCode(),
                    req.getJob(),
                    req.getRole(),
                    user.getUid(),
                    stored.isViewPrice()
            );
            if(updCount <= 0) {
                try {
                    teamMapper.addAccountTeam(
                            req.getUid(),
                            req.getTeamId(),
                            req.getJob(),
                            MemberStatus.APPROVED.getStatusCode(),
                            req.getRole(),
                            user.getUid(),
                            stored.isViewPrice()
                    );
                }
                catch (DuplicateKeyException e) {
                    log.warn("권한 수정 에러[updateRole] : {}(이미 해당 팀에 소속된 사용자입니다.) - 시간 : {}, user : {}, req : {}", DATA_INTEGRITY_VIOLATION.getMessage(), LocalDateTime.now(), user, req);
                    throw new CommonExceptions(DATA_INTEGRITY_VIOLATION);
                }
            }
        }

        return true;
    }

    /** 현장 내 Lv4/Lv5 승인 멤버 노출 권한 일괄 변경 (본인 제외) */
    @Transactional
    public BulkUpdMemberExposureRes bulkUpdateExposure(LoginRes user, BulkUpdMemberExposureReq req) {
        String userRole = memberMapper.getMemberRoleInThisSite(user.getUid(), req.getSiteId());
        if (userRole == null) {
            log.warn("노출 권한 일괄 수정 에러 - 현장 접근 권한 없음 user : {}, req : {}", user, req);
            throw new CommonExceptions(SITE_ACCESS_DENIED);
        }

        String targetRole = req.getRole();
        if (!LEVEL4.getLevel().equals(targetRole) && !LEVEL5.getLevel().equals(targetRole)) {
            throw new CommonExceptions(INVALID_PARAMETER);
        }

        int callerLevel = Integer.parseInt(userRole);
        int targetLevel = Integer.parseInt(targetRole);
        if (callerLevel >= targetLevel && !Objects.equals(userRole, targetRole)) {
            log.warn("노출 권한 일괄 수정 에러 - 권한 부족 userRole : {}, targetRole : {}", userRole, targetRole);
            throw new CommonExceptions(ACCESS_DENIED);
        }

        boolean canViewPrice = Boolean.TRUE.equals(req.getCanViewPrice());
        String approvedStatus = MemberStatus.APPROVED.getStatusCode();
        String excludedUid = user.getUid();

        int updatedCount;
        if (LEVEL4.getLevel().equals(targetRole)) {
            updatedCount = siteMapper.bulkUpdateMemberExposureBySiteRole(
                    req.getSiteId(),
                    targetRole,
                    approvedStatus,
                    canViewPrice,
                    user.getUid(),
                    excludedUid
            );
        } else {
            updatedCount = teamMapper.bulkUpdateMemberExposureBySiteRole(
                    req.getSiteId(),
                    targetRole,
                    approvedStatus,
                    canViewPrice,
                    user.getUid(),
                    excludedUid
            );
        }

        return BulkUpdMemberExposureRes.builder()
                .updatedCount(updatedCount)
                .build();
    }

//    @Transactional
//    public Boolean deleteMyAccount(LoginRes user) {
//        // LV2일 때 company uid 변경
//        memberMapper.retireCEO(user.getUid());
//        // lv3일때 삭제
//        memberMapper.deleteSiteAccount(user.getUid());
//        // lv4 ~ 5일때 삭제
//        memberMapper.deleteTeamAccount(user.getUid());
//        // 다 삭제 했으면 유저 테이블에서도 삭제
//        memberMapper.deleteUser(user.getUid());
//        return true;
//    }
}


