package com.healingsam.angeljournal.config;

import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.CachingConfigurer;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.interceptor.CacheErrorHandler;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.DependsOn;

/**
 * 캐시 설정
 * Redis 캐시는 RedisConfig에서 설정됨
 */
@Configuration
@EnableCaching
public class CacheConfig implements CachingConfigurer {

    private final CacheManager cacheManager;

    public CacheConfig(CacheManager cacheManager) {
        this.cacheManager = cacheManager;
    }

    /**
     * 캐시 오류 핸들러 등록
     * 역직렬화 오류 등 캐시 읽기 오류 발생 시 캐시를 무효화하고 재조회하도록 처리
     */
    @Override
    public CacheErrorHandler errorHandler() {
        return new CustomCacheErrorHandler();
    }
}