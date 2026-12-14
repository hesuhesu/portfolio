package com.healingsam.angeljournal.user.health.room.pass.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.health.room.pass.dto.req.HealthRoomPassModifyReq;
import com.healingsam.angeljournal.user.health.room.pass.dto.req.HealthRoomPassUpsertReq;
import com.healingsam.angeljournal.user.health.room.pass.dto.res.HealthRoomPassRes;
import com.healingsam.angeljournal.user.health.room.pass.service.HealthRoomPassService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/health-room-pass")
public class HealthRoomPassController {

    private final HealthRoomPassService healthRoomPassService;

    @Operation(summary = "oid로 보건실 이용 확인증 조회(상세)")
    @GetMapping("/{oid}")
    public ResponseEntity<ApiResponse<HealthRoomPassRes>> healthRoomPassDetailsByOid(
        @PathVariable Integer oid) {

        HealthRoomPassRes response = healthRoomPassService.findByOid(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "diaryLogOid로 보건실 이용 확인증 조회(상세)")
    @GetMapping
    public ResponseEntity<ApiResponse<HealthRoomPassRes>> healthROomPassDetailsByDiaryLogOid(
        @RequestParam Integer diaryLogOid) {

        HealthRoomPassRes response = healthRoomPassService.findByDiaryLogOid(diaryLogOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "보건실 이용 확인증 생성/수정")
    @PostMapping
    public ResponseEntity<ApiResponse<HealthRoomPassRes>> healthRoomPassUpsert
        (@RequestBody @Valid HealthRoomPassUpsertReq request) {

        HealthRoomPassRes response = healthRoomPassService.upsertHealthRoomPass(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "보건실 이용 확인증 내용 수정")
    @PutMapping("/{oid}")
    public ResponseEntity<ApiResponse<HealthRoomPassRes>> healthROomPassModify(
        @PathVariable Integer oid,
        @RequestBody @Valid HealthRoomPassModifyReq request) {

        HealthRoomPassRes response = healthRoomPassService.modifyHealthRoomPass(oid, request);

        return DefaultRes.build(response);
    }
}
