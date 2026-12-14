package com.healingsam.angeljournal.user.commcode.service;

import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.domain.Commcode;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * Commcode 캐싱 서비스
 * 증상계통 코드 등 자주 조회되는 공통 코드를 캐싱
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CommcodeCacheService {

    private final CommcodeMapper commcodeMapper;
    private final CacheManager cacheManager;

    /**
     * 애플리케이션 시작 시 기존 캐시 무효화
     * (타입 정보 없는 기존 캐시 제거)
     */
    @PostConstruct
    public void init() {
        // 타입 정보 없는 기존 캐시 무효화
        String[] cacheNames = {"commcode", "commcodeList", "qnaList"};
        
        for (String cacheName : cacheNames) {
            try {
                var cache = cacheManager.getCache(cacheName);
                if (cache != null) {
                    cache.clear();
                    log.info("기존 {} 캐시 무효화 완료", cacheName);
                }
            } catch (Exception e) {
                log.warn("{} 캐시 무효화 중 오류 발생 (무시 가능)", cacheName, e);
            }
        }
    }

    /**
     * 증상계통 코드 조회 (캐싱 적용)
     */
    @Cacheable(value = "commcode", key = "'SC_' + #code", unless = "#result == null")
    public Optional<Commcode> getSymptomCategoryCode(String code) {
        return commcodeMapper.selectByCategoryAndCode("SC", code);
    }

    /**
     * commcode 캐시 전체 무효화 (기존 타입 정보 없는 캐시 제거용)
     */
    @CacheEvict(value = "commcode", allEntries = true)
    public void evictAllCommcodeCache() {
        // 캐시 무효화
    }

    /**
     * 증상계통 코드 전체 조회 (캐싱 적용)
     */
    @Cacheable(value = "commcodeList", key = "'SC_ALL'", unless = "#result == null || #result.isEmpty()")
    public Map<String, String> getAllSymptomCategoryCodes() {
        List<Commcode> commcodes = commcodeMapper.selectAllByCategory("SC");
        Map<String, String> codeMap = new HashMap<>();
        for (Commcode commcode : commcodes) {
            codeMap.put(commcode.getCode(), commcode.getCodeValue());
        }
        return codeMap;
    }
}
