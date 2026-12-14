package com.healingsam.angeljournal.user.auth.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

/**
 * Redis를 이용한 토큰 관리 서비스
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RedisTokenService {

    private static final String REFRESH_TOKEN_PREFIX = "refresh_token:";
    private static final String ACCESS_TOKEN_BLACKLIST_PREFIX = "blacklist:access_token:";
    private static final String REFRESH_TOKEN_BLACKLIST_PREFIX = "blacklist:refresh_token:";

    private final RedisTemplate<String, Object> redisTemplate;

    /**
     * Refresh Token을 Redis에 저장
     * @param userId 사용자 ID
     * @param refreshToken Refresh Token
     * @param expirationTime 만료 시간 (밀리초)
     */
    public void saveRefreshToken(String userId, String refreshToken, long expirationTime) {
        String key = REFRESH_TOKEN_PREFIX + userId;
        try {
            redisTemplate.opsForValue().set(key, refreshToken, expirationTime, TimeUnit.MILLISECONDS);
            log.info("Refresh Token 저장 완료 - userId: {}, expiration: {}ms", userId, expirationTime);
        } catch (Exception e) {
            log.error("Refresh Token 저장 실패 - userId: {}", userId, e);
            throw new RuntimeException("Refresh Token 저장 실패", e);
        }
    }

    /**
     * Refresh Token 조회
     * @param userId 사용자 ID
     * @return Refresh Token (없으면 null)
     */
    public String getRefreshToken(String userId) {
        String key = REFRESH_TOKEN_PREFIX + userId;
        try {
            Object token = redisTemplate.opsForValue().get(key);
            return token != null ? token.toString() : null;
        } catch (Exception e) {
            log.error("Refresh Token 조회 실패 - userId: {}", userId, e);
            return null;
        }
    }

    /**
     * Refresh Token 삭제 (로그아웃 시 사용)
     * @param userId 사용자 ID
     */
    public void deleteRefreshToken(String userId) {
        String key = REFRESH_TOKEN_PREFIX + userId;
        try {
            redisTemplate.delete(key);
            log.info("Refresh Token 삭제 완료 - userId: {}", userId);
        } catch (Exception e) {
            log.error("Refresh Token 삭제 실패 - userId: {}", userId, e);
        }
    }

    /**
     * Refresh Token 존재 여부 확인
     * @param userId 사용자 ID
     * @param refreshToken 확인할 Refresh Token
     * @return 존재 여부
     */
    public boolean validateRefreshToken(String userId, String refreshToken) {
        String storedToken = getRefreshToken(userId);
        return storedToken != null && storedToken.equals(refreshToken);
    }

    /**
     * Access Token을 블랙리스트에 추가 (로그아웃 시 사용)
     * @param accessToken Access Token
     * @param expirationTime 만료 시간 (밀리초)
     */
    public void addAccessTokenToBlacklist(String accessToken, long expirationTime) {
        String key = ACCESS_TOKEN_BLACKLIST_PREFIX + accessToken;
        try {
            redisTemplate.opsForValue().set(key, "blacklisted", expirationTime, TimeUnit.MILLISECONDS);
            log.info("Access Token 블랙리스트 추가 완료 - expiration: {}ms", expirationTime);
        } catch (Exception e) {
            log.error("Access Token 블랙리스트 추가 실패", e);
        }
    }

    /**
     * Access Token이 블랙리스트에 있는지 확인
     * @param accessToken Access Token
     * @return 블랙리스트 여부
     */
    public boolean isAccessTokenBlacklisted(String accessToken) {
        String key = ACCESS_TOKEN_BLACKLIST_PREFIX + accessToken;
        try {
            return Boolean.TRUE.equals(redisTemplate.hasKey(key));
        } catch (Exception e) {
            log.error("Access Token 블랙리스트 확인 실패", e);
            return false;
        }
    }

    /**
     * Refresh Token을 블랙리스트에 추가
     * @param refreshToken Refresh Token
     * @param expirationTime 만료 시간 (밀리초)
     */
    public void addRefreshTokenToBlacklist(String refreshToken, long expirationTime) {
        String key = REFRESH_TOKEN_BLACKLIST_PREFIX + refreshToken;
        try {
            redisTemplate.opsForValue().set(key, "blacklisted", expirationTime, TimeUnit.MILLISECONDS);
            log.info("Refresh Token 블랙리스트 추가 완료 - expiration: {}ms", expirationTime);
        } catch (Exception e) {
            log.error("Refresh Token 블랙리스트 추가 실패", e);
        }
    }

    /**
     * Refresh Token이 블랙리스트에 있는지 확인
     * @param refreshToken Refresh Token
     * @return 블랙리스트 여부
     */
    public boolean isRefreshTokenBlacklisted(String refreshToken) {
        String key = REFRESH_TOKEN_BLACKLIST_PREFIX + refreshToken;
        try {
            return Boolean.TRUE.equals(redisTemplate.hasKey(key));
        } catch (Exception e) {
            log.error("Refresh Token 블랙리스트 확인 실패", e);
            return false;
        }
    }

    /**
     * 사용자의 모든 토큰 삭제 (로그아웃 시 사용)
     * @param userId 사용자 ID
     */
    public void deleteAllUserTokens(String userId) {
        deleteRefreshToken(userId);
        log.info("사용자 모든 토큰 삭제 완료 - userId: {}", userId);
    }
}
