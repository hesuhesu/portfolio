package com.healingsam.angeljournal.user.member.scheduler;

import com.healingsam.angeljournal.user.member.service.OnlineUserService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class OnlineUserScheduler {
    
    private final OnlineUserService onlineUserService;
    
    /**
     * 매 5분마다 오프라인 사용자 정리
     */
    @Scheduled(fixedRate = 300000) // 5분 = 300,000ms
    public void cleanupOfflineUsers() {
        try {
            log.debug("🔄 Starting scheduled cleanup of offline users...");
            
            // 메모리 캐시 기반 정리
            onlineUserService.cleanupOfflineUsers();
            
            // DB 기반 정리 (더 정확함)
            onlineUserService.cleanupInactiveUsersFromDB();
            
            log.debug("✅ Completed scheduled cleanup of offline users");
        } catch (Exception e) {
            log.error("❌ Failed to cleanup offline users", e);
        }
    }
}