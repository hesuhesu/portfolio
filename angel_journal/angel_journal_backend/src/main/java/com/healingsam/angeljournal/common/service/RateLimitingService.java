package com.healingsam.angeljournal.common.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

/**
 * Redis를 이용한 Rate Limiting 서비스
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class RateLimitingService {

    private static final String RATE_LIMIT_PREFIX = "rate_limit:";

    private final RedisTemplate<String, Object> redisTemplate;

    /**
     * Rate Limiting 체크
     * @param key Rate Limiting 키 (예: IP 주소, 사용자 ID)
     * @param maxRequests 최대 요청 수
     * @param timeWindow 시간 윈도우 (초)
     * @return 허용 여부
     */
    public boolean isAllowed(String key, int maxRequests, long timeWindow) {
        String redisKey = RATE_LIMIT_PREFIX + key;
        
        try {
            Long currentCount = redisTemplate.opsForValue().increment(redisKey);
            
            if (currentCount == 1) {
                // 첫 요청인 경우 TTL 설정
                redisTemplate.expire(redisKey, timeWindow, TimeUnit.SECONDS);
            }
            
            boolean allowed = currentCount <= maxRequests;
            
            if (!allowed) {
                log.warn("Rate limit 초과 - key: {}, count: {}, max: {}", key, currentCount, maxRequests);
            }
            
            return allowed;
        } catch (Exception e) {
            log.error("Rate limiting 체크 중 오류 발생 - key: {}", key, e);
            // Redis 오류 시 허용 (fail-open)
            return true;
        }
    }

    /**
     * Rate Limiting 카운트 리셋
     * @param key Rate Limiting 키
     */
    public void reset(String key) {
        String redisKey = RATE_LIMIT_PREFIX + key;
        try {
            redisTemplate.delete(redisKey);
        } catch (Exception e) {
            log.error("Rate limiting 리셋 중 오류 발생 - key: {}", key, e);
        }
    }

    /**
     * 현재 Rate Limiting 카운트 조회
     * @param key Rate Limiting 키
     * @return 현재 카운트
     */
    public long getCurrentCount(String key) {
        String redisKey = RATE_LIMIT_PREFIX + key;
        try {
            Object count = redisTemplate.opsForValue().get(redisKey);
            return count != null ? Long.parseLong(count.toString()) : 0;
        } catch (Exception e) {
            log.error("Rate limiting 카운트 조회 중 오류 발생 - key: {}", key, e);
            return 0;
        }
    }
}
