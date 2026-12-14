package com.healingsam.angeljournal.user.member.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.member.dto.req.HeartbeatReq;
import com.healingsam.angeljournal.user.member.dto.res.OnlineUserRes;
import com.healingsam.angeljournal.user.member.service.OnlineUserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/online-users")
@RequiredArgsConstructor
@Tag(name = "온라인 사용자 관리", description = "실시간 사용자 접속 상태 관리")
public class OnlineUserController {

    private final OnlineUserService onlineUserService;

    @PostMapping("/heartbeat")
    @Operation(summary = "하트비트 전송", description = "사용자의 활성 상태를 서버에 알림")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> sendHeartbeat(@RequestBody HeartbeatReq request) {
        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        // 마스터 계정 로그인의 경우 무시
        if (ao.getMasterYn() != null && ao.getMasterYn().equals("Y")) {
            return DefaultRes.build();
        }

        // 현재 로그인한 사용자의 OID로 설정
        request.setMemberOid(ao.getMember().getOid());

        onlineUserService.updateHeartbeat(request);

        return DefaultRes.build();
    }

    @GetMapping("/list")
    @Operation(summary = "온라인 사용자 목록 조회 (메모리 캐시)", description = "현재 온라인 상태인 사용자 목록을 메모리에서 조회")
    public ResponseEntity<DefaultRes.ApiResponse<List<OnlineUserRes>>> getOnlineUsers() {
        List<OnlineUserRes> onlineUsers = onlineUserService.getOnlineUsers();
        return DefaultRes.build(onlineUsers);
    }

    @GetMapping("/list/db")
    @Operation(summary = "온라인 사용자 목록 조회 (DB 기반)", description = "DB의 member 테이블에서 온라인 상태인 사용자 목록을 조회")
    public ResponseEntity<DefaultRes.ApiResponse<List<OnlineUserRes>>> getOnlineUsersFromDB() {
        List<OnlineUserRes> onlineUsers = onlineUserService.getOnlineUsersFromDB();
        return DefaultRes.build(onlineUsers);
    }

    @GetMapping("/check/{memberOid}")
    @Operation(summary = "특정 사용자 온라인 상태 확인", description = "특정 사용자의 온라인 상태를 확인")
    public ResponseEntity<DefaultRes.ApiResponse<Boolean>> checkUserOnline(@PathVariable Integer memberOid) {
        boolean isOnline = onlineUserService.isUserOnline(memberOid);
        return DefaultRes.build(isOnline);
    }

    @PostMapping("/logout")
    @Operation(summary = "로그아웃 처리", description = "사용자를 온라인 목록에서 제거")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> logout() {
        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
                .getAuthentication().getPrincipal();

        onlineUserService.removeUser(ao.getMember().getOid());

        return DefaultRes.build();
    }
}