package com.straumann.user.auth.service;

import com.straumann.common.exception.CommonExceptions;
import com.straumann.user.auth.dto.req.ChangePasswordReq;
import com.straumann.user.auth.dto.req.IsCorrectCodeReq;
import com.straumann.user.auth.dto.req.RefreshPasswordReq;
import com.straumann.user.auth.dto.req.RegisterPasswordReq;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.enums.Role;
import com.straumann.user.auth.mapper.AuthMapper;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import static com.straumann.common.exception.enums.ExceptionEnum.*;
import static com.straumann.user.auth.service.AuthService.isExpired;

@Service
@RequiredArgsConstructor
@Slf4j
public class PasswordService {
    private final AuthMapper authMapper;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public Void changePassword(LoginRes user, ChangePasswordReq req) {
        if(!passwordEncoder.matches(req.getOldPassword(), user.getPassword())) {
            log.warn("changePassword 에러 [패스워드 불일치] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(AUTH_FAIL);
        }
        if(user.getRole().equals(Role.VENDOR.getRoleCode())) {
            if(!user.getIsPasswordInitialized()) {
                if(isExpired(user.getAuthCodeIssuedTime())) {
                    log.warn("changePassword 에러 [인증시각 지남, 초기 설정] - user : {}, authCodeIssuedTime : {}", user.getUid(), user.getAuthCodeIssuedTime());
                    throw new CommonExceptions(AUTH_FAIL);
                }
            }
        }

        IsCorrectCodeReq isCorrectCodeReq = IsCorrectCodeReq.builder()
                .authCode(req.getAuthCode())
                .build();
        if(user.getRole().equals(Role.VENDOR.getRoleCode())) {
            if(!user.getIsPasswordInitialized() && !authMapper.isCorrectCode(user, isCorrectCodeReq)) {
                log.warn("changePassword 에러 [인증번호 불일치] - user : {}, req : {}", user.getUid(), req.getAuthCode());
                throw new CommonExceptions(AUTH_FAIL);
            }
        }
        authMapper.changePassword(user.getUid(), passwordEncoder.encode(req.getNewPassword()));
        return null;
    }

    @Transactional
    public Void registerPassword(LoginRes user, RegisterPasswordReq req) {
        if(!passwordEncoder.matches(req.getOldPassword(), user.getPassword())) {
            log.warn("registerPassword 에러 [패스워드 불일치] - user : {} req : {}", user.getUid(), req);
            throw new CommonExceptions(AUTH_FAIL);
        }
        authMapper.changePassword(user.getUid(), passwordEncoder.encode(req.getNewPassword()));
        return null;
    }

    @Transactional
    public Void refreshPassword(RefreshPasswordReq req) {
        LoginRes user = authMapper.signIn(req.getCode())
                .orElseThrow( () -> {
                    log.warn("refreshPassword에러 - 찾을 수 없는 사용자 코드 req: {}", req);
                    return new CommonExceptions(NOT_USE_THIS_EMAIL_OR_CODE);
                });
        if(!user.getIsPasswordInitialized()) {
            log.warn("refreshPassword 에러 [초기설정 미이행] - user : {}, authCodeIssuedTime : {}", user.getUid(), user.getAuthCodeIssuedTime());
            throw new CommonExceptions(AUTH_FAIL);
        }
        if(isExpired(user.getPasswordCodeIssuedTime())) {
            log.warn("refreshPassword 에러 [인증시각 지남, 변경] - user : {}, authCodeIssuedTime : {}", user.getUid(), user.getPasswordCodeIssuedTime());
            throw new CommonExceptions(AUTH_FAIL);
        }
        IsCorrectCodeReq isCorrectCodeReq = IsCorrectCodeReq.builder()
                .authCode(req.getAuthCode())
                .build();
        if(!authMapper.isCorrectCode(user, isCorrectCodeReq)) {
            log.warn("refreshPassword 에러 [인증번호 불일치] - user : {}, req : {}", user.getUid(), req.getAuthCode());
            throw new CommonExceptions(AUTH_FAIL);
        }
        authMapper.changePassword(user.getUid(), passwordEncoder.encode(req.getPassword()));
        return null;
    }
}
