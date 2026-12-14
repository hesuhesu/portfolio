package com.straumann.user.auth.service;

import com.straumann.common.exception.CommonExceptions;
import com.straumann.security.JwtTokenProvider;
import com.straumann.user.auth.dto.req.*;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.user.auth.mapper.AuthLogMapper;
import com.straumann.user.auth.mapper.AuthMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

import static com.straumann.common.exception.enums.ExceptionEnum.*;
import static com.straumann.user.auth.util.Generator.generateAuthCode;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {
    private final AuthMapper authMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final MailService mailService;
    private final AuthLogMapper authLogMapper;

    @Transactional(readOnly = true)
    public LoginRes login(LoginReq req) {
        LoginRes member = authMapper.signIn(req.getId())
                .orElseThrow(() -> new CommonExceptions(AUTHENTICATION_FAILED));

        if(!passwordEncoder.matches(req.getPassword(), member.getPassword())) {
            throw new CommonExceptions(AUTHENTICATION_FAILED);
        }

        String accessToken = jwtTokenProvider.generateToken(
                member.getUid(),
                member.getRole(),
                member.getName(),
                member.getContact(),
                member.getUemail()
        );

        authLogMapper.insertLog(member);

        return LoginRes.builder()
                .uid(member.getUid())
                .role(member.getRole())
                .accessToken(accessToken)
                .isPasswordInitialized(member.getIsPasswordInitialized())
                .build();
    }

    @Transactional(readOnly = true)
    public void sendEmailCode(LoginRes loginRes, AuthEmailReq req) {
        if(!loginRes.getIsPasswordInitialized()) {
            if(loginRes.getAuthCodeIssuedTime() != null && !isExpired(loginRes.getAuthCodeIssuedTime())) {
                log.warn("sendEmailCode에러[비밀번호 등록 용] - 이메일 보낸지 5분 경과 안함 user : {}, req : {}, authTime : {}", loginRes.getUid(), req, loginRes.getAuthCodeIssuedTime());
                throw new CommonExceptions(ALREADY_SEND_EMAIL);
            }
        }
        if(loginRes.getIsPasswordInitialized()) {
            if(loginRes.getPasswordCodeIssuedTime() != null && !isExpired(loginRes.getPasswordCodeIssuedTime())) {
                log.warn("sendEmailCode에러[비밀번호 변경 용] - 이메일 보낸지 5분 경과 안함 user : {}, req : {}, authTime : {}", loginRes.getUid(), req, loginRes.getAuthCodeIssuedTime());
                throw new CommonExceptions(ALREADY_SEND_EMAIL);
            }
        }
        if(!loginRes.getUemail().equals(req.getEmail())) {
            log.warn("sendEmailCode에러 - 이메일 불일치 user : {}, req : {}, email : {}", loginRes.getUid(), req, loginRes.getUemail());
            throw new CommonExceptions(NOT_REGISTER_THIS_EMAIL);
        }
        String code = generateAuthCode();
        authMapper.insertMailCode(loginRes, code);
        mailService.sendAuthCode(req.getEmail(), code);
    }

    public static boolean isExpired(LocalDateTime issuedTime) {
        return issuedTime.plusMinutes(5).isBefore(LocalDateTime.now());
    }

    @Transactional(readOnly = true)
    public Boolean isCorrectCode(LoginRes user, IsCorrectCodeReq req) {
        return authMapper.isCorrectCode(user, req);
    }

    @Transactional
    public void sendNoAuthEmailCode(NoAuthEmailReq req) {
        if(!authMapper.isExistVendorHasThisEmail(req.getCode(), req.getUemail())) {
            log.warn("sendNoAuthEmailCode에러 - 이메일 불일치 req : {}", req);
            throw new CommonExceptions(NOT_USE_THIS_EMAIL_OR_CODE);
        }
        LoginRes loginRes = authMapper.signIn(req.getCode())
                .orElseThrow(() -> {
                    log.warn("sendNoAuthEmailCode에러 - 찾을 수 없는 사용자 코드 req: {}", req);
                    return new CommonExceptions(NOT_USE_THIS_EMAIL_OR_CODE);
                });

        if(!loginRes.getIsPasswordInitialized() || loginRes.getAuthCodeIssuedTime() == null) {
            log.warn("sendNoAuthEmailCode에러 - 비밀번호 등록을 수행하지 않음 req : {}", req);
            throw new CommonExceptions(STATE_NOT_ALLOWED);
        }

        if(!isExpired(loginRes.getAuthCodeIssuedTime())) {
            log.warn("sendNoAuthEmailCode에러 - 이메일 보낸지 5분 경과 안함 req : {}", req);
            throw new CommonExceptions(ALREADY_SEND_EMAIL);
        }

        String code = generateAuthCode();
        authMapper.insertMailCode(loginRes, code);
        mailService.sendAuthCode(req.getUemail(), code);
    }

    @Transactional(readOnly = true)
    public Boolean isCorrectCodeNoAuth(IsCorrectCodeNoAuthReq req) {
        LoginRes user = authMapper.signIn(req.getCode())
                .orElseThrow(() -> {
                    log.warn("isCorrectCodeNoAuth에러 - 찾을 수 없는 사용자 코드 req: {}", req);
                    return new CommonExceptions(NOT_USE_THIS_EMAIL_OR_CODE);
                });
        if(!user.getIsPasswordInitialized()) {
            log.warn("isCorrectCodeNoAuth 에러 [초기설정 미이행] - user : {}, authCodeIssuedTime : {}", user.getUid(), user.getAuthCodeIssuedTime());
            throw new CommonExceptions(AUTH_FAIL);
        }
        if(isExpired(user.getPasswordCodeIssuedTime())) {
            log.warn("isCorrectCodeNoAuth 에러 [인증시각 지남, 변경] - user : {}, authCodeIssuedTime : {}", user.getUid(), user.getPasswordCodeIssuedTime());
            throw new CommonExceptions(AUTH_FAIL);
        }
        IsCorrectCodeReq isCorrectCodeReq = IsCorrectCodeReq.builder()
                .authCode(req.getAuthCode())
                .build();
        return authMapper.isCorrectCode(user, isCorrectCodeReq);
    }
}
