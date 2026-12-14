package com.material.site.service;

import java.util.List;

import com.material.company.mapper.CompanyMapper;
import com.material.site.dto.req.*;
import com.material.site.dto.res.GetSiteCountRes;
import com.material.site.dto.res.GetSiteRes;
import com.material.team.dto.req.SetTeamReq;
import com.material.team.mapper.TeamMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.material.common.exception.CommonExceptions;
import com.material.site.dto.res.GetSiteCountResOld;
import com.material.site.dto.res.GetSiteResOld;
import com.material.site.mapper.SiteMapper;
import com.material.user.auth.dto.res.LoginRes;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import static com.material.common.exception.enums.ExceptionEnum.ALREADY_SIGNED_UP;
import static com.material.member.enums.Level.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class SiteService {

    private final SiteMapper siteMapper;
    private final TeamMapper teamMapper;
    private final CompanyMapper companyMapper;

    /** 현장 목록 조회 */
    public GetSiteCountResOld getSiteListOld(LoginRes user, GetSiteReq req) {
    	List<GetSiteResOld> list = siteMapper.getMyCompanySiteListOld(user.getUid(), req);
    	Integer totalCount = siteMapper.getMyCompanySiteListCount(user.getUid(), req);
        
    	return GetSiteCountResOld.builder()
                .totalCount(totalCount)
                .list(list)
                .build();
    }

    /** 현장 상세 조회 */
    public GetSiteResOld getSiteDetail(Long id) {
        return siteMapper.getSiteDetail(id);
    }

    /** 현장 등록 */
    @Transactional
    public GetSiteResOld createSite(SetSiteReq req) {
    	
    	String newCode = generateSiteCode();
        req.setSiteCode(newCode);


        siteMapper.insertSite(req);

        SetTeamReq teamReq = SetTeamReq.builder()
                .siteId(req.getSiteId())
                .teamName("-")
                .description("현장별 기본 팀")
                .isDefault(true)
                .build();

        teamMapper.insertTeam(teamReq);

        return siteMapper.getSiteDetail(req.getSiteId());
    }
    
    @Transactional
    public void enterSite(LoginRes user, EnterSiteReq req) {
        String role = LEVEL4.getLevel();
        //팀원이면서 관리자일 수는 없으니 해당 부분 체크
        Boolean isTeamMember = teamMapper.isExistTeamAccountInThisSite(user, req.getSiteId());
        if(isTeamMember) {
            log.warn("enterSite 에러 발생[이미 팀원임] - user : {}, req : {}, reason : {}", user, req, ALREADY_SIGNED_UP.getMessage());
            throw new CommonExceptions(ALREADY_SIGNED_UP);
        }
        Boolean isSiteManager = siteMapper.isExistSiteAccountInThisSite(user, req.getSiteId());
        if(isSiteManager) {
            log.warn("enterSite 에러 발생[이미 해당 사이트의 관리자[lv3 혹은 lv4]임 - user : {}, req : {}, reason : {}", user, req, ALREADY_SIGNED_UP.getMessage());
            throw new CommonExceptions(ALREADY_SIGNED_UP);
        }
        siteMapper.enterSite(user.getUid(), req.getSiteId(), role, req.getJob());
    }

    /** 현장 정보 수정 */
    @Transactional
    public GetSiteResOld updateSite(Long id, UpdSiteReq req) {

        siteMapper.updateSite(id, req);

        return siteMapper.getSiteDetail(id);
    }

    /** 현장 상태 값 변경 (1: 활성, 2: 비활성) */
    @Transactional
    public GetSiteResOld updateStatusSite(Long id, UpdStatusSiteReq req) {

        siteMapper.updateStatusSite(id, req);

        return siteMapper.getSiteDetail(id);
    }

    
    public String generateSiteCode() {

        // DB에서 가장 큰 코드 가져오기
        String lastCode = siteMapper.getLastSiteCode(); // e.g., "SITE_000014"

        int nextNumber = 1;

        if (lastCode != null) {
            String numberPart = lastCode.substring(5);  // "000014"
            nextNumber = Integer.parseInt(numberPart) + 1;
        }

        return "SITE_" + String.format("%06d", nextNumber);
    }

    @Transactional(readOnly = true)
    public GetSiteCountResOld getSiteListPerCompany(GetSiteListPerCompanyReq req) {
        List<GetSiteResOld> list = siteMapper.getSiteListPerCompany(req);
        Integer totalCount = siteMapper.getSiteListPerCompanyCount(req);

        return GetSiteCountResOld.builder()
                .list(list)
                .totalCount(totalCount)
                .build();
    }

    @Transactional(readOnly = true)
    public GetSiteCountResOld getAllSiteList(GetSiteReq req) {
        List<GetSiteResOld> list = siteMapper.getAllSiteList(req);
        Integer totalCount = siteMapper.getAllSiteListCount(req);

        return GetSiteCountResOld.builder()
                .list(list)
                .totalCount(totalCount)
                .build();
    }

    @Transactional(readOnly = true)
    public GetSiteCountRes getSiteList(LoginRes user, GetSiteReq req) {
        List<GetSiteRes> list = siteMapper.getMyCompanySiteList(user.getUid(), req);
        Integer totalCount = siteMapper.getAllSiteListCount(req);
        return  GetSiteCountRes.builder()
                .list(list)
                .totalCount(totalCount)
                .build();
    }
}
