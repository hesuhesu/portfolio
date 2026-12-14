package com.material.team.service;

import java.util.List;

import com.material.site.mapper.SiteMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.material.common.exception.CommonExceptions;
import com.material.site.dto.req.EnterSiteReq;
import com.material.team.dto.req.GetTeamReq;
import com.material.team.dto.req.SetTeamReq;
import com.material.team.dto.req.UpdTeamReq;
import com.material.team.dto.res.GetTeamCountRes;
import com.material.team.dto.res.GetTeamRes;
import com.material.team.mapper.TeamMapper;
import com.material.user.auth.dto.res.LoginRes;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import static com.material.common.exception.enums.ExceptionEnum.ALREADY_REGISTERED_TEAM;
import static com.material.common.exception.enums.ExceptionEnum.ALREADY_SIGNED_UP;

@Service
@RequiredArgsConstructor
@Slf4j
public class TeamService {

    private final TeamMapper teamMapper;
    
    private final SiteMapper siteMapper;

    public GetTeamCountRes getTeamList(@Valid GetTeamReq req) {
    	List<GetTeamRes> list = teamMapper.getTeamList(req);
    	Integer totalCount = teamMapper.getTeamListCount(req);
        
    	return GetTeamCountRes.builder()
                .totalCount(totalCount)
                .list(list)
                .build();
    }

    public GetTeamRes getTeamDetail(Long id) {
        return teamMapper.getTeamDetail(id);
    }

    @Transactional
    public GetTeamRes createTeam(SetTeamReq req) {
        assertTeamNameUnique(req.getSiteId(), req.getTeamName(), null);
        teamMapper.insertTeam(req);
        return teamMapper.getTeamDetail(req.getTeamId());
    }

    @Transactional
    public GetTeamRes updateTeam(Long id, UpdTeamReq req) {
        GetTeamRes existing = teamMapper.getTeamDetail(id);
        if (existing != null && req.getTeamName() != null && !req.getTeamName().isBlank()) {
            assertTeamNameUnique(existing.getSiteId(), req.getTeamName(), id);
        }
        teamMapper.updateTeam(id, req);
        return teamMapper.getTeamDetail(id);
    }

    private void assertTeamNameUnique(Long siteId, String teamName, Long excludeTeamId) {
        if (siteId == null || teamName == null || teamName.isBlank()) {
            return;
        }
        Boolean exists = teamMapper.existsBySiteIdAndTeamName(siteId, teamName.trim(), excludeTeamId);
        if (Boolean.TRUE.equals(exists)) {
            log.warn("팀명 중복 - siteId : {}, teamName : {}, excludeTeamId : {}", siteId, teamName, excludeTeamId);
            throw new CommonExceptions(ALREADY_REGISTERED_TEAM);
        }
    }

    @Transactional
    public void deleteTeam(Long id) {
        teamMapper.updateAccountTeamToDefault(id);
        teamMapper.deleteTeam(id);
    }
    
    @Transactional
    public void enterTeam(LoginRes user, EnterSiteReq req) {
    	Boolean isTeamMember = teamMapper.isExistTeamAccountInThisSite(user, req.getSiteId());
        if(isTeamMember) {
            log.warn("enterTeam 에러 발생[이미 팀원임] - user : {}, req : {}, reason : {}", user, req, ALREADY_SIGNED_UP.getMessage());
            throw new CommonExceptions(ALREADY_SIGNED_UP);
        }
        Boolean isSiteMember = siteMapper.isExistSiteAccountInThisSite(user, req.getSiteId());
        if(isSiteMember) {
            log.warn("enterTeam 에러 발생[해당 현장의 관리자(lv3 혹은 lv4)임] - user : {}, req : {}, reason : {}", user, req, ALREADY_SIGNED_UP.getMessage());
            throw new CommonExceptions(ALREADY_SIGNED_UP);
        }
        teamMapper.enterTeam(user.getUid(), req.getTeamId(), req.getJob());
    }
}

