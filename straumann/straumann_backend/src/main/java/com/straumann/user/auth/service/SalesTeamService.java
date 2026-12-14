package com.straumann.user.auth.service;

import com.straumann.common.exception.CommonExceptions;
import com.straumann.user.auth.dto.req.SetTeamLeaderReq;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.dto.res.SalesTeamRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.SalesTeamMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;

import static com.straumann.common.exception.enums.ExceptionEnum.ACCESS_DENIED;
import static com.straumann.common.exception.enums.ExceptionEnum.DATA_NOT_FOUND;

@Service
@RequiredArgsConstructor
@Slf4j
public class SalesTeamService {
    private final SalesTeamMapper salesTeamMapper;

    @Transactional(readOnly = true)
    public List<SalesTeamRes> getTeams() {
        List<SalesTeamRes> teams = salesTeamMapper.selectTeams();
        for (SalesTeamRes team : teams) {
            team.setMembers(salesTeamMapper.selectMembersByTeam(team.getTeamCode()));
        }
        return teams;
    }

    @Transactional(readOnly = true)
    public SalesTeamRes getTeam(LoginRes user, String teamCode) {
        assertCanViewTeam(user, teamCode);
        return loadTeam(teamCode);
    }

    private SalesTeamRes loadTeam(String teamCode) {
        SalesTeamRes team = salesTeamMapper.selectTeam(teamCode);
        if (team == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        team.setMembers(salesTeamMapper.selectMembersByTeam(teamCode));
        return team;
    }

    @Transactional
    public SalesTeamRes setTeamLeader(LoginRes user, String teamCode, SetTeamLeaderReq req) {
        assertManager(user);
        SalesTeamRes team = salesTeamMapper.selectTeam(teamCode);
        if (team == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        String leaderSgrp = req.getLeaderSgrp();
        if (leaderSgrp == null || leaderSgrp.isBlank()) {
            log.warn("[setTeamLeader] 팀장 sgrp 누락 - teamCode : {}", teamCode);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        validateSalesAssignable(leaderSgrp);

        String previousLeader = team.getLeaderSgrp();
        if (previousLeader != null && !previousLeader.equals(leaderSgrp)) {
            salesTeamMapper.updateUserRole(previousLeader, Role.SALES_USER.getRoleCode());
        }

        salesTeamMapper.clearLeaderIfMatches(leaderSgrp);
        salesTeamMapper.deleteMembersBySgrp(leaderSgrp);
        salesTeamMapper.updateTeamLeader(teamCode, leaderSgrp);
        salesTeamMapper.updateUserRole(leaderSgrp, Role.RSM.getRoleCode());

        return loadTeam(teamCode);
    }

    /** 팀장 지정 해제(공석). 기존 팀장은 영업팀원(role 2)으로 복귀 */
    @Transactional
    public SalesTeamRes clearTeamLeader(LoginRes user, String teamCode) {
        assertManager(user);
        SalesTeamRes team = salesTeamMapper.selectTeam(teamCode);
        if (team == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        String previousLeader = team.getLeaderSgrp();
        if (previousLeader != null && !previousLeader.isBlank()) {
            salesTeamMapper.updateUserRole(previousLeader, Role.SALES_USER.getRoleCode());
        }
        salesTeamMapper.updateTeamLeader(teamCode, null);
        return loadTeam(teamCode);
    }

    @Transactional
    public SalesTeamRes addTeamMember(LoginRes user, String teamCode, String memberSgrp) {
        assertCanManageTeamMembers(user, teamCode);
        SalesTeamRes team = salesTeamMapper.selectTeam(teamCode);
        if (team == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        // 팀원 추가는 영업팀원만 가능 (팀장·영업관리 제외)
        validateSalesMemberOnly(memberSgrp);
        // 해당 팀의 팀장은 팀원으로 추가 불가
        if (Objects.equals(team.getLeaderSgrp(), memberSgrp)) {
            log.warn("[addTeamMember] 팀장은 팀원으로 추가 불가 - teamCode : {}, memberSgrp : {}", teamCode, memberSgrp);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        salesTeamMapper.insertMember(teamCode, memberSgrp);
        return loadTeam(teamCode);
    }

    @Transactional
    public SalesTeamRes removeTeamMember(LoginRes user, String teamCode, String memberSgrp) {
        assertCanManageTeamMembers(user, teamCode);
        if (salesTeamMapper.selectTeam(teamCode) == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        salesTeamMapper.deleteMember(teamCode, memberSgrp);
        return loadTeam(teamCode);
    }

    @Transactional
    public void assignCe(LoginRes user, String sgrp) {
        assertManager(user);
        String role = salesTeamMapper.selectUserRole(sgrp);
        if (role == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        // 영업팀원·영업팀장 → 영업관리 지정 가능 (팀장/팀원 배정은 아래에서 해제)
        if (!Objects.equals(role, Role.SALES_USER.getRoleCode())
                && !Objects.equals(role, Role.RSM.getRoleCode())) {
            log.warn("[assignCe] 영업팀원·팀장만 CE로 지정 가능 - sgrp : {}, role : {}", sgrp, role);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        salesTeamMapper.clearLeaderIfMatches(sgrp);
        salesTeamMapper.deleteMembersBySgrp(sgrp);
        salesTeamMapper.updateUserRole(sgrp, Role.CE.getRoleCode());
    }

    @Transactional
    public void revokeCe(LoginRes user, String sgrp) {
        assertManager(user);
        String role = salesTeamMapper.selectUserRole(sgrp);
        if (!Objects.equals(role, Role.CE.getRoleCode())) {
            log.warn("[revokeCe] CE 계정만 해제 가능 - sgrp : {}, role : {}", sgrp, role);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        salesTeamMapper.updateUserRole(sgrp, Role.SALES_USER.getRoleCode());
    }

    @Transactional(readOnly = true)
    public List<String> getCeAccounts() {
        return salesTeamMapper.selectCeUids();
    }

    private void validateSalesAssignable(String sgrp) {
        String role = salesTeamMapper.selectUserRole(sgrp);
        if (role == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        if (!Objects.equals(role, Role.SALES_USER.getRoleCode())
                && !Objects.equals(role, Role.RSM.getRoleCode())) {
            log.warn("[validateSalesAssignable] 영업/팀장만 배정 가능 - sgrp : {}, role : {}", sgrp, role);
            throw new CommonExceptions(ACCESS_DENIED);
        }
    }

    /** 팀원 추가용: 영업팀원만 허용 (팀장은 어떤 팀의 팀원으로도 불가) */
    private void validateSalesMemberOnly(String sgrp) {
        String role = salesTeamMapper.selectUserRole(sgrp);
        if (role == null) {
            throw new CommonExceptions(DATA_NOT_FOUND);
        }
        if (!Objects.equals(role, Role.SALES_USER.getRoleCode())) {
            log.warn("[validateSalesMemberOnly] 영업팀원만 팀원 추가 가능 - sgrp : {}, role : {}", sgrp, role);
            throw new CommonExceptions(ACCESS_DENIED);
        }
        String leaderTeamCode = salesTeamMapper.selectTeamCodeByLeader(sgrp);
        if (leaderTeamCode != null) {
            log.warn("[validateSalesMemberOnly] 팀장은 팀원으로 추가 불가 - sgrp : {}, leaderTeam : {}", sgrp, leaderTeamCode);
            throw new CommonExceptions(ACCESS_DENIED);
        }
    }

    private void assertCanViewTeam(LoginRes user, String teamCode) {
        if (Objects.equals(user.getRole(), Role.MANAGER.getRoleCode())
                || Objects.equals(user.getRole(), Role.CE.getRoleCode())) {
            return;
        }
        if (Objects.equals(user.getRole(), Role.RSM.getRoleCode())) {
            SalesTeamRes team = salesTeamMapper.selectTeam(teamCode);
            if (team == null) {
                throw new CommonExceptions(DATA_NOT_FOUND);
            }
            if (!Objects.equals(team.getLeaderSgrp(), user.getUid())) {
                log.warn("[assertCanViewTeam] 팀장은 본인 팀만 조회 가능 - user : {}, teamCode : {}", user.getUid(), teamCode);
                throw new CommonExceptions(ACCESS_DENIED);
            }
            return;
        }
        throw new CommonExceptions(ACCESS_DENIED);
    }

    private void assertCanManageTeamMembers(LoginRes user, String teamCode) {
        assertManager(user);
    }

    private void assertManager(LoginRes user) {
        if (!Objects.equals(user.getRole(), Role.MANAGER.getRoleCode())) {
            log.warn("[assertManager] 통합관리자만 가능 - user : {}, role : {}", user.getUid(), user.getRole());
            throw new CommonExceptions(ACCESS_DENIED);
        }
    }
}
