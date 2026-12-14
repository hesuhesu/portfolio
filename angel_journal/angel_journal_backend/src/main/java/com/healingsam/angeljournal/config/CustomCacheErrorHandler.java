package com.healingsam.angeljournal.config;

import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.Cache;
import org.springframework.cache.interceptor.CacheErrorHandler;

/**
 * 캐시 오류 핸들러
 * 역직렬화 오류 등 캐시 읽기 오류 발생 시 캐시를 무효화하고 재조회하도록 처리
 */
@Slf4j
public class CustomCacheErrorHandler implements CacheErrorHandler {

    @Override
    public void handleCacheGetError(RuntimeException exception, Cache cache, Object key) {
        // 캐시 읽기 오류 발생 시 해당 캐시를 무효화하고 재조회하도록 처리
        log.warn("캐시 읽기 오류 발생 - cache: {}, key: {}, 오류 무시하고 재조회 진행", 
            cache != null ? cache.getName() : "unknown", key, exception);
        
        // 해당 캐시 전체 무효화 (기존 캐시가 손상되었을 수 있음)
        if (cache != null) {
            try {
                cache.clear();
                log.info("캐시 무효화 완료 - cache: {}", cache.getName());
            } catch (Exception e) {
                log.error("캐시 무효화 중 오류 발생 - cache: {}", cache != null ? cache.getName() : "unknown", e);
            }
        }
        
        // 예외를 무시하고 메서드를 실행하여 DB에서 재조회하도록 함
        // (예외를 다시 던지지 않음)
    }

    @Override
    public void handleCachePutError(RuntimeException exception, Cache cache, Object key, Object value) {
        // 캐시 쓰기 오류 발생 시 로그만 남기고 계속 진행
        log.warn("캐시 쓰기 오류 발생 - cache: {}, key: {}, 오류 무시하고 계속 진행", 
            cache != null ? cache.getName() : "unknown", key, exception);
    }

    @Override
    public void handleCacheEvictError(RuntimeException exception, Cache cache, Object key) {
        // 캐시 삭제 오류 발생 시 로그만 남기고 계속 진행
        log.warn("캐시 삭제 오류 발생 - cache: {}, key: {}, 오류 무시하고 계속 진행", 
            cache != null ? cache.getName() : "unknown", key, exception);
    }

    @Override
    public void handleCacheClearError(RuntimeException exception, Cache cache) {
        // 캐시 전체 삭제 오류 발생 시 로그만 남기고 계속 진행
        log.warn("캐시 전체 삭제 오류 발생 - cache: {}, 오류 무시하고 계속 진행", 
            cache != null ? cache.getName() : "unknown", exception);
    }
}
