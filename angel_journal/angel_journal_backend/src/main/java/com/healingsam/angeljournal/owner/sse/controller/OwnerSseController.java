package com.healingsam.angeljournal.owner.sse.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.owner.sse.dto.req.OwnerSseTestMessageAllReq;
import com.healingsam.angeljournal.owner.sse.dto.req.OwnerSseTestMessageReq;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseConnectionRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseConnectionStatsRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseDetachRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseSchoolConnectionRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseServerStatusRes;
import com.healingsam.angeljournal.owner.sse.dto.res.OwnerSseTestMessageRes;
import com.healingsam.angeljournal.owner.sse.service.OwnerSseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/owner/sse")
@Tag(name = "관리자 - SSE 관리", description = "Owner 전용 진료 대기 SSE 모니터링·제어 API")
@PreAuthorize("@authUtils.isOwner()")
public class OwnerSseController {

    private final OwnerSseService ownerSseService;

    @GetMapping("/connections")
    @Operation(summary = "SSE 연결 현황 조회", description = "현재 활성 SSE 구독 목록을 조회합니다.")
    public ResponseEntity<ApiResponse<List<OwnerSseConnectionRes>>> findConnections() {
        return DefaultRes.build(ownerSseService.findConnections());
    }

    @GetMapping("/connections/stats")
    @Operation(summary = "SSE 연결 통계 조회", description = "현재 연결 수와 서버 기동 이후 최대 연결 수를 조회합니다.")
    public ResponseEntity<ApiResponse<OwnerSseConnectionStatsRes>> findConnectionStats() {
        return DefaultRes.build(ownerSseService.findConnectionStats());
    }

    @GetMapping("/connections/by-school")
    @Operation(summary = "기관별 SSE 연결 수 조회", description = "기관(학교)별 활성 SSE 연결 수를 조회합니다.")
    public ResponseEntity<ApiResponse<List<OwnerSseSchoolConnectionRes>>> findSchoolConnectionCounts() {
        return DefaultRes.build(ownerSseService.findSchoolConnectionCounts());
    }

    @GetMapping("/connections/by-school/{schoolOid}")
    @Operation(summary = "특정 기관 SSE 연결 현황 조회", description = "지정한 기관(학교)의 활성 SSE 구독 목록을 조회합니다.")
    public ResponseEntity<ApiResponse<List<OwnerSseConnectionRes>>> findConnectionsBySchool(
        @Parameter(description = "기관(학교) OID", example = "101", required = true)
        @PathVariable @Positive Integer schoolOid) {
        return DefaultRes.build(ownerSseService.findConnectionsBySchool(schoolOid));
    }

    @DeleteMapping("/connections")
    @Operation(summary = "전체 SSE 연결 강제 종료", description = "모든 활성 SSE 구독을 강제로 종료합니다.")
    public ResponseEntity<ApiResponse<OwnerSseDetachRes>> detachAll() {
        return DefaultRes.buildUpdateMsg(ownerSseService.detachAll());
    }

    @DeleteMapping("/connections/schools/{schoolOid}")
    @Operation(summary = "특정 학교 SSE 연결 강제 종료", description = "지정한 학교(학교)의 모든 SSE 구독을 강제로 종료합니다.")
    public ResponseEntity<ApiResponse<OwnerSseDetachRes>> detachBySchool(
        @Parameter(description = "학교 OID", example = "101", required = true)
        @PathVariable @Positive Integer schoolOid) {
        return DefaultRes.buildUpdateMsg(ownerSseService.detachBySchool(schoolOid));
    }

    @PostMapping("/test-message")
    @Operation(summary = "SSE 테스트 메시지 발송", description = "지정한 학교의 모든 SSE 구독자에게 테스트 이벤트를 발송합니다.")
    public ResponseEntity<ApiResponse<OwnerSseTestMessageRes>> sendTestMessage(
        @Valid @RequestBody OwnerSseTestMessageReq request) {
        return DefaultRes.build(ownerSseService.sendTestMessage(request));
    }

    @PostMapping("/test-message/all")
    @Operation(summary = "SSE 테스트 메시지 전체 발송", description = "모든 활성 SSE 구독자에게 테스트 이벤트를 발송합니다.")
    public ResponseEntity<ApiResponse<OwnerSseTestMessageRes>> sendTestMessageToAll(
        @Valid @RequestBody OwnerSseTestMessageAllReq request) {
        return DefaultRes.build(ownerSseService.sendTestMessageToAll(request));
    }

    @GetMapping("/status")
    @Operation(summary = "SSE 서버 상태 조회", description = "Heartbeat 주기, Emitter 타임아웃, 연결 수 등 SSE 서버 상태를 조회합니다.")
    public ResponseEntity<ApiResponse<OwnerSseServerStatusRes>> findServerStatus() {
        return DefaultRes.build(ownerSseService.findServerStatus());
    }
}
