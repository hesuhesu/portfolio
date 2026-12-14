package com.material.member.controller;

import com.material.common.DefaultRes;
import com.material.member.service.MemberService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Profile({"local", "dev"})
@RestController
@RequiredArgsConstructor
@RequestMapping("/test")
public class TestMemberController {
    //TODO 배포 후 삭제할 것
//    private final MemberService memberService;
//    @DeleteMapping
//    @Operation(summary = "테스트 용 계정 삭제 컨트롤러")
//    public ResponseEntity<DefaultRes.ApiResponse<Boolean>> deleteMyAccount(
//            @AuthenticationPrincipal LoginRes user
//    ) {
//        return DefaultRes.build(memberService.deleteMyAccount(user));
//    }
}
