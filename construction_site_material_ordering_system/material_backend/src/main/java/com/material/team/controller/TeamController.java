package com.material.team.controller;

import io.swagger.v3.oas.annotations.Operation;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.material.common.DefaultRes;
import com.material.common.DefaultRes.ApiResponse;
import com.material.site.dto.req.EnterSiteReq;
import com.material.team.dto.req.GetTeamReq;
import com.material.team.dto.req.SetTeamReq;
import com.material.team.dto.req.UpdTeamReq;
import com.material.team.dto.res.GetTeamCountRes;
import com.material.team.dto.res.GetTeamRes;
import com.material.team.service.TeamService;
import com.material.user.auth.dto.res.LoginRes;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/team")
@RequiredArgsConstructor
@Slf4j
public class TeamController {

    private final TeamService teamService;

    @GetMapping
    public ResponseEntity<ApiResponse<GetTeamCountRes>> list(@Valid GetTeamReq req) {
        log.info("팀 리스트[list] 조회 - req : {}", req);
        return DefaultRes.build(teamService.getTeamList(req));
    }

    @GetMapping("/{id}")
    @Operation(summary = "팀 세부 정보 조회 (lv2 ~ lv5 가능, 현장에 속해야 함)")
    @PreAuthorize("@authz.userCanAccessThisTeamAsLv2ToLv5(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetTeamRes>> get(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id) {
        log.info("팀 세부 정보 조회[get] 호출 - user : {}, id : {}", user, id);
        return DefaultRes.build(teamService.getTeamDetail(id));
    }

    @PostMapping
    @Operation(summary = "팀 생성 (lv3 가능, 현장에 속해야 함)")
    @PreAuthorize("@authz.lv3UserInThisSite(#user, #req.siteId)")
    public ResponseEntity<DefaultRes.ApiResponse<GetTeamRes>> create(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody @Valid SetTeamReq req) {
        log.info("팀 생성[create] 호출 - user : {}, req : {}", user, req);
        return DefaultRes.build(teamService.createTeam(req));
    }

    @PutMapping("/{id}")
    @Operation(summary = "팀 업데이트 (lv3 가능, 현장에 속해야함)")
    @PreAuthorize("@authz.userCanAccessThisTeamAsLv3(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<GetTeamRes>> update(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id, @RequestBody UpdTeamReq req) {
        log.info("팀 업데이트[update] 호출 - user : {}, id : {}, req : {}", user, id, req);
        return DefaultRes.build(teamService.updateTeam(id, req));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "팀 삭제(lv3 가능, 현장에 속해야 함)")
    @PreAuthorize("@authz.userCanAccessThisTeamAsLv3(#user, #id)")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteTeam(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id) {
        log.info("팀 삭제 호출 - user : {}, id : {}", user, id);
    	teamService.deleteTeam(id);
    	return DefaultRes.buildDeleteMsg(); 
    }
    
    @PostMapping("/enterTeam")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> enterTeam(@AuthenticationPrincipal LoginRes user, @RequestBody @Valid EnterSiteReq req) {
        log.info("팀 입장[enterTeam] 호출 - user : {}, req : {}", user, req);
    	teamService.enterTeam(user, req);
    	return DefaultRes.buildSaveMsg();
    }
}
