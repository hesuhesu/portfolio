package com.material.user.company.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.material.common.DefaultRes;
import com.material.common.exception.CommonExceptions;
import com.material.common.exception.enums.ExceptionEnum;
import com.material.user.auth.dto.req.SignInWithKakaoReq;
import com.material.user.auth.dto.res.LoginRes;
import com.material.user.auth.dto.service.AuthService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/companys")
@Tag(name = "사용자 회사/현장/팀 API")
public class UserCompanyController {

    private final AuthService authService;
    
    @Operation(summary = "회사/현장/팀 등록", description = "회사/현장/팀 등록")
    @PostMapping("/insertUserCompany")
    public ResponseEntity<DefaultRes.ApiResponse<LoginRes>> insertUserCompany(
        @RequestBody @Valid SignInWithKakaoReq request,
        HttpServletRequest servletRequest) {

    	LoginRes response = authService.signInWithKakao(request, servletRequest);

        return DefaultRes.build(response);
    }
}
