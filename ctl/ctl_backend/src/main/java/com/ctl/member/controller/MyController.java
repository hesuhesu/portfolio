package com.ctl.member.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.model.Member;
import com.ctl.member.dto.req.MyUpdateReq;
import com.ctl.member.dto.res.MemberDetailRes;
import com.ctl.member.service.MyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/my")
@RequiredArgsConstructor
@Tag(name = "내정보 API")
public class MyController {

    private final MyService myService;

    @Operation(
            summary = "내정보 조회",
            description = "토큰의 로그인 사용자 정보로 DB에서 내 상세 정보 및 메뉴 권한을 조회합니다."
    )
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<MemberDetailRes>> getMyInfo(
            @AuthenticationPrincipal Member member
    ) {
        return DefaultRes.build(myService.getMyInfo(member));
    }

    @Operation(
            summary = "내정보 수정",
            description = "토큰의 로그인 사용자 정보로 이름·직책·부서·전화번호·이메일·비밀번호를 수정합니다. 비밀번호는 입력 시에만 변경됩니다."
    )
    @PutMapping
    public ResponseEntity<DefaultRes.ApiResponse<MemberDetailRes>> updateMyInfo(
            @AuthenticationPrincipal Member member,
            @Valid @RequestBody MyUpdateReq req
    ) {
        return DefaultRes.buildUpdateMsg(myService.updateMyInfo(member, req));
    }
}
