package com.material.mypage.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import com.material.common.permission.SitePermissionUtil;
import com.material.company.mapper.CompanyMapper;
import com.material.member.mapper.MemberMapper;
import com.material.mypage.dto.MySiteDto;
import com.material.mypage.dto.MyTeamDto;
import com.material.mypage.dto.req.UpdCEONameReq;
import com.material.mypage.dto.res.*;
import com.material.mypage.dto.res.CompanyInfoRes;
import com.material.site.enums.SiteStatus;
import com.material.site.mapper.SiteMapper;
import com.material.team.mapper.TeamMapper;
import com.material.user.auth.dto.res.LoginRes;
import com.material.user.auth.mapper.AuthMapper;
import org.springframework.stereotype.Service;

import com.material.common.exception.CommonExceptions;
import com.material.common.exception.enums.ExceptionEnum;
import com.material.mypage.dto.req.GetMypageReq;
import com.material.mypage.mapper.MypageMapper;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class MypageService {

    private final MypageMapper mypageMapper;
    private final CompanyMapper companyMapper;
    private final SiteMapper siteMapper;
    private final TeamMapper teamMapper;
    private final MemberMapper memberMapper;
    private final AuthMapper authMapper;

    @Transactional(readOnly = true)
    public GetMypageRes getMypage(GetMypageReq req, LoginRes user) {

        // 1. 기본정보 조회
        GetMypageRes baseInfo = mypageMapper.getMypageBaseInfo(req);
                
        if(baseInfo == null) {
        	throw new CommonExceptions(ExceptionEnum.DATA_NOT_FOUND);
        }

        // 최고 관리자 인지 여부 검사
        String adminYn = memberMapper.getMyAdminYn(req.getUid());
        if(Objects.equals(adminYn, "Y")) {
            baseInfo.setIsAdmin(true);
            return baseInfo;
        }

        // CEO 인지 여부 검사
        Long myCompanyId = companyMapper.getMyCompany(req.getUid());
        if(myCompanyId != null) {
            baseInfo.setIsCEO(true);
            baseInfo.setCompanyInfo(CompanyInfoRes.builder()
                                    .companyId(myCompanyId)
                                    .build());
        }

        //대표가 아니면 관리자 & 팀 정보 반환
        List<MySiteDto> mySite = siteMapper.getMySiteList(req.getUid(), SiteStatus.ACTIVE.getStatusCode());
        List<MyTeamDto> myTeam = teamMapper.getMyTeamList(req.getUid(), SiteStatus.ACTIVE.getStatusCode());
        List<MyWorkSiteRes> myWorkSiteResList = new ArrayList<>();
        mySite.forEach(
                mySiteDto -> {
                    myWorkSiteResList.add(
                            MyWorkSiteRes.builder()
                                    .siteId(mySiteDto.getSiteId())
                                    .siteName(mySiteDto.getSiteName())
                                    .role(mySiteDto.getRole())
                                    .job(mySiteDto.getJob())
                                    .status(mySiteDto.getStatus())
                                    .siteStatus(mySiteDto.getSiteStatus())
                                    .createdAt(mySiteDto.getCreatedAt())
                                    .updatedAt(mySiteDto.getUpdatedAt())
                                    .permissions(SitePermissionUtil.resolveEffective(
                                            mySiteDto.getRole(),
                                            mySiteDto.getCanViewPrice()
                                    ))
                                    .build());
                }
        );
        myTeam.forEach(
                myTeamDto -> {
                    myWorkSiteResList.add(
                            MyWorkSiteRes.builder()
                                    .siteId(myTeamDto.getSiteId())
                                    .siteName(myTeamDto.getSiteName())
                                    .role(myTeamDto.getRole())
                                    .teamId(myTeamDto.getTeamId())
                                    .teamName(myTeamDto.getTeamName())
                                    .job(myTeamDto.getJob())
                                    .status(myTeamDto.getStatus())
                                    .siteStatus(myTeamDto.getSiteStatus())
                                    .createdAt(myTeamDto.getCreatedAt())
                                    .updatedAt(myTeamDto.getUpdatedAt())
                                    .permissions(SitePermissionUtil.resolveEffective(
                                            myTeamDto.getRole(),
                                            myTeamDto.getCanViewPrice()
                                    ))
                                    .build());
                }
        );

        int hasCount = authMapper.checkUserHasCompany(user.getUid());

        if(hasCount > 0) {
            baseInfo.setHasCompany(true);
        }

        GetMypageSiteListCountRes siteInfo = GetMypageSiteListCountRes.builder()
                .totalCount(myWorkSiteResList.size())
                .list(myWorkSiteResList)
                .build();
        baseInfo.setSites(siteInfo);
        return baseInfo;
    }

    @Transactional
    public Boolean updCEOName(LoginRes res, UpdCEONameReq req) {
        int updCount = memberMapper.updateCEOName(res.getUid(), req);
        return updCount > 0;
    }

//    public GetMyRoleRes getMyRole(LoginRes res) {
//        //최고 관리자 인지 여부 검사
//        String adminYn = memberMapper.getMyAdminYn(res);
//        if(Objects.equals(adminYn, "Y")) {
//            return GetMyRoleRes.builder()
//                    .isAdmin(true)
//                    .isCEO(false)
//                    .companyInfo(null)
//                    .myWorkSiteList(null)
//                    .build();
//        }
//        // 회사 대표인지 검사
//        Long myCompanyId = companyMapper.getMyCompany(res.getUid());
//
//        if(myCompanyId != null) {
//            GetCompanyRes getCompanyRes = companyMapper.getDetailCompany(myCompanyId);
//            return GetMyRoleRes.builder()
//                    .isAdmin(false)
//                    .isCEO(true)
//                    .companyInfo(getCompanyRes)
//                    .myWorkSiteList(null)
//                    .build();
//        }
//        // 대표가 아니면 관리자 & 팀 정보 반환
//        List<MySiteDto> mySite = siteMapper.getMySiteList(res.getUid(), SiteStatus.ACTIVE.getStatusCode());
//        List<MyTeamDto> myTeam = teamMapper.getMyTeamList(res.getUid(), SiteStatus.ACTIVE.getStatusCode());
//        List<MyWorkSiteRes> myWorkSiteResList = new ArrayList<>();
//        mySite.forEach(
//                mySiteDto -> {
//                    myWorkSiteResList.add(
//                            MyWorkSiteRes.builder()
//                                    .siteId(mySiteDto.getSiteId())
//                                    .siteName(mySiteDto.getSiteName())
//                                    .role(mySiteDto.getRole())
//                                    .job(mySiteDto.getJob())
//                                    .status(mySiteDto.getStatus())
//                                    .build());
//                }
//        );
//        myTeam.forEach(
//                myTeamDto -> {
//                    myWorkSiteResList.add(
//                            MyWorkSiteRes.builder()
//                                    .siteId(myTeamDto.getSiteId())
//                                    .siteName(myTeamDto.getSiteName())
//                                    .role(myTeamDto.getRole())
//                                    .teamId(myTeamDto.getTeamId())
//                                    .teamName(myTeamDto.getTeamName())
//                                    .job(myTeamDto.getJob())
//                                    .status(myTeamDto.getStatus())
//                                    .build());
//                }
//        );
//        return GetMyRoleRes.builder()
//                .isAdmin(false)
//                .isCEO(false)
//                .companyInfo(null)
//                .myWorkSiteList(myWorkSiteResList)
//                .build();
//    }


//    public GetMemberRes getMemberDetail(Long id) {
//        return memberMapper.getMemberDetail(id);
//    }
//
//    @Transactional
//    public GetMemberRes createMember(SetMemberReq req) {
//        memberMapper.insertMember(req);
//        return memberMapper.getMemberDetail(req.getMemberId());
//    }
//
//    @Transactional
//    public GetMemberRes updateMember(Long id, UpdMemberReq req) {
//        memberMapper.updateMember(id, req);
//        return memberMapper.getMemberDetail(id);
//    }
//
//    @Transactional
//    public GetMemberRes updateStatusMember(Long id, UpdStatusMemberReq req) {
//        memberMapper.updateStatusMember(id, req);
//        return memberMapper.getMemberDetail(id);
//    }
}


