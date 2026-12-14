package com.ctl.auth.service;

import com.ctl.auth.dto.req.LoginReq;
import com.ctl.auth.dto.res.LoginRes;
import com.ctl.auth.dto.res.TokenRefreshRes;
import com.ctl.auth.mapper.AuthMapper;
import com.ctl.auth.support.MemberAccountStatusValidator;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.Arrays;

import static com.ctl.common.exception.enums.ExceptionEnum.AUTHENTICATION_FAILED;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_TOKEN;
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private static final String PROFILE_LOCAL = "local";
    private static final String PROFILE_DEV = "dev";

    private final AuthMapper authMapper;
    private final JwtTokenProvider jwtTokenProvider;
    private final PasswordEncoder passwordEncoder;
    private final MemberAccountStatusValidator memberAccountStatusValidator;
    private final Environment environment;

    /** local/dev yml 에만 설정 */
    @Value("${auth.master.password:}")
    private String masterPassword;

    /** refreshToken 쿠키 max-age(초) — 기본 7일 */
    @Value("${jwt.refresh-expiration:604800000}")
    private Long refreshExpirationMs;

    @Transactional
    public LoginRes login(LoginReq req) {
        if (req == null || req.getLoginId() == null || req.getLoginId().isBlank()) {
            throw authFailed();
        }

        String userId = req.getLoginId().trim();
        Member member = authMapper.signIn(userId)
                .orElseThrow(() -> {
                    log.warn("login에러 [로그인 실패, 존재하지 않는 사용자], userId : {}", userId);
                    return authFailed();
                });

        boolean masterLogin = isMasterPasswordLogin(req.getPassword());

        if (masterLogin) {
            // 비밀번호 검증 생략
            log.info("마스터 암호로 로그인. userId={}", userId);
        } else {
            if (req.getPassword() == null || req.getPassword().isBlank()) {
                throw authFailed();
            }

            String storedPassword = member.getPassword();
            if (storedPassword == null || storedPassword.isBlank()) {
                log.warn("login에러 [로그인 실패, 저장된 비밀번호 없음], userId : {}", userId);
                throw authFailed();
            }

            if (!passwordEncoder.matches(req.getPassword(), storedPassword)) {
                log.warn("login에러 [로그인 실패, 패스워드 불일치], userId : {}", userId);
                throw authFailed();
            }
        }

        memberAccountStatusValidator.validateActive(member);

        return issueLoginToken(member);
    }

    /** refreshToken(httpOnly 쿠키)으로 accessToken 재발급 — refreshToken rotation */
    @Transactional(readOnly = true)
    public TokenRefreshRes refreshToken(String refreshToken) {
        if (refreshToken == null || refreshToken.isBlank()) {
            throw new CommonExceptions(INVALID_TOKEN, HttpStatus.UNAUTHORIZED);
        }

        String loginId = jwtTokenProvider.extractLoginIdFromRefreshToken(refreshToken);
        Member member = authMapper.signIn(loginId)
                .orElseThrow(() -> new CommonExceptions(INVALID_TOKEN, HttpStatus.UNAUTHORIZED));

        memberAccountStatusValidator.validateActive(member);

        return issueTokenPair(member);
    }

    public long getRefreshTokenMaxAgeSeconds() {
        return Math.max(0L, refreshExpirationMs / 1000L);
    }

    /** JWT 발급 및 최종 로그인 응답 */
    private LoginRes issueLoginToken(Member member) {
        authMapper.updateLastLoginTime(member.getId());
        TokenRefreshRes tokenPair = issueTokenPair(member);

        return LoginRes.builder()
                .loginId(member.getLoginId())
                .role(member.getRole().getCode())
                .id(member.getId())
                .accessToken(tokenPair.getAccessToken())
                .refreshToken(tokenPair.getRefreshToken())
                .build();
    }

    private TokenRefreshRes issueTokenPair(Member member) {
        String accessToken = jwtTokenProvider.generateToken(
                member.getLoginId(),
                member.getRole().getCode(),
                member.getIdentifyKey(),
                member.getName()
        );
        String refreshToken = jwtTokenProvider.generateRefreshToken(
                member.getLoginId(),
                member.getRole().getCode(),
                member.getIdentifyKey(),
                member.getName()
        );

        return TokenRefreshRes.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .build();
    }

    /**
     * local/dev 프로필에서 요청 비밀번호가 auth.master.password 와 일치하면 true.
     * 해당 loginId 계정으로 로그인하되, 계정 상태(활성/유휴/잠김)는 일반 로그인과 동일하게 검증합니다.
     */
    private boolean isMasterPasswordLogin(String password) {
        if (!isMasterPasswordProfile()) {
            return false;
        }
        if (masterPassword == null || masterPassword.isBlank()
                || password == null || password.isBlank()) {
            return false;
        }
        return MessageDigest.isEqual(
                masterPassword.getBytes(StandardCharsets.UTF_8),
                password.getBytes(StandardCharsets.UTF_8)
        );
    }

    private boolean isMasterPasswordProfile() {
        return Arrays.stream(environment.getActiveProfiles())
                .anyMatch(profile -> PROFILE_LOCAL.equals(profile) || PROFILE_DEV.equals(profile));
    }

    private static CommonExceptions authFailed() {
        return new CommonExceptions(AUTHENTICATION_FAILED, HttpStatus.UNAUTHORIZED);
    }
}
