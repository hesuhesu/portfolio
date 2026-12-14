package com.healingsam.angeljournal.user.member.service;

import com.healingsam.angeljournal.user.domain.Member;
import com.healingsam.angeljournal.user.member.dto.req.HeartbeatReq;
import com.healingsam.angeljournal.user.member.dto.res.OnlineUserRes;
import com.healingsam.angeljournal.user.member.mapper.MemberMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class OnlineUserService {
    
    private final MemberMapper memberMapper;
    
    // 메모리에 온라인 사용자 정보 저장 (실제 운영환경에서는 Redis 사용 권장)
    private final Map<Integer, OnlineUserInfo> onlineUsers = new ConcurrentHashMap<>();
    
    // 30분간 활동이 없으면 오프라인으로 간주
    private static final int OFFLINE_THRESHOLD_MINUTES = 30;
    
    /**
     * 하트비트 업데이트
     */
    public void updateHeartbeat(HeartbeatReq request) {
        LocalDateTime now = LocalDateTime.now();
        
        // 메모리 캐시 업데이트
        OnlineUserInfo userInfo = onlineUsers.getOrDefault(request.getMemberOid(), new OnlineUserInfo());
        userInfo.setMemberOid(request.getMemberOid());
        userInfo.setLastActiveTime(now);
        userInfo.setCurrentPage(request.getCurrentPage());
        
        onlineUsers.put(request.getMemberOid(), userInfo);
        
        // DB의 member 테이블 업데이트 (하트비트 전용)
        try {
            memberMapper.updateMemberHeartbeat(request.getMemberOid(), request.getCurrentPage());
            
            log.debug("Heartbeat updated for member: {} at {}", request.getMemberOid(), now);
        } catch (Exception e) {
            log.error("Failed to update member heartbeat in DB for member: {}", request.getMemberOid(), e);
        }
    }
    
    /**
     * 온라인 사용자 목록 조회 (메모리 캐시 기반)
     */
    public List<OnlineUserRes> getOnlineUsers() {
        LocalDateTime threshold = LocalDateTime.now().minusMinutes(OFFLINE_THRESHOLD_MINUTES);
        
        return onlineUsers.values().stream()
                .filter(user -> user.getLastActiveTime().isAfter(threshold))
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    /**
     * 온라인 사용자 목록 조회 (DB 기반)
     */
    public List<OnlineUserRes> getOnlineUsersFromDB() {
        try {
            List<Member> onlineMembers = memberMapper.selectOnlineMembers(OFFLINE_THRESHOLD_MINUTES);
            
            return onlineMembers.stream()
                    .map(this::convertMemberToResponse)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            log.error("Failed to get online users from DB", e);
            return List.of();
        }
    }
    
    /**
     * 특정 사용자의 온라인 상태 확인
     */
    public boolean isUserOnline(Integer memberOid) {
        OnlineUserInfo userInfo = onlineUsers.get(memberOid);
        if (userInfo == null) {
            return false;
        }
        
        LocalDateTime threshold = LocalDateTime.now().minusMinutes(OFFLINE_THRESHOLD_MINUTES);
        return userInfo.getLastActiveTime().isAfter(threshold);
    }
    
    /**
     * 사용자 로그아웃 처리
     */
    public void removeUser(Integer memberOid) {
        onlineUsers.remove(memberOid);
        
        // DB에서도 로그아웃 상태로 업데이트
        try {
            memberMapper.updateMemberLogout(memberOid);
            
            log.debug("User logged out and removed from online list: {}", memberOid);
        } catch (Exception e) {
            log.error("Failed to update member logout status in DB for member: {}", memberOid, e);
        }
    }
    
    /**
     * 오프라인 사용자 정리 (스케줄러에서 주기적 호출)
     */
    public void cleanupOfflineUsers() {
        LocalDateTime threshold = LocalDateTime.now().minusMinutes(OFFLINE_THRESHOLD_MINUTES);
        
        // 오프라인으로 간주될 사용자들을 먼저 찾기
        List<Integer> offlineUserIds = onlineUsers.entrySet().stream()
                .filter(entry -> entry.getValue().getLastActiveTime().isBefore(threshold))
                .map(entry -> entry.getKey())
                .collect(Collectors.toList());
        
        // DB에서 오프라인 상태로 업데이트
        for (Integer memberOid : offlineUserIds) {
            try {
                memberMapper.updateMemberOffline(memberOid);
            } catch (Exception e) {
                log.error("Failed to update offline status in DB for member: {}", memberOid, e);
            }
        }
        
        // 메모리에서 제거
        onlineUsers.entrySet().removeIf(entry -> 
            entry.getValue().getLastActiveTime().isBefore(threshold)
        );
        
        if (!offlineUserIds.isEmpty()) {
            log.debug("Cleaned up {} offline users. Current online count: {}", 
                    offlineUserIds.size(), onlineUsers.size());
        }
    }
    
    /**
     * DB 기반 비활성 사용자 정리 (스케줄러에서 호출)
     */
    public void cleanupInactiveUsersFromDB() {
        try {
            log.debug("🔍 Checking for inactive users (threshold: {} minutes)", OFFLINE_THRESHOLD_MINUTES);
            
            // 디버그: 모든 사용자 상태 확인
            List<Member> allMembers = memberMapper.selectAllMembersForDebug();
            log.debug("📋 Recent members status:");
            for (Member member : allMembers) {
                log.debug("  - ID: {}, LoginSts: {}, LastView: {}, ApprovedYn: {}", 
                        member.getMemberId(), member.getLoginsts(), member.getLastviewDt(), member.getApprovedYn());
            }
            
            // DB에서 비활성 사용자 조회
            List<Member> inactiveMembers = memberMapper.selectInactiveMembers(OFFLINE_THRESHOLD_MINUTES);
            
            log.debug("📊 Found {} inactive users", inactiveMembers.size());
            
            if (!inactiveMembers.isEmpty()) {
                // 비활성 사용자 정보 로그
                for (Member member : inactiveMembers) {
                    log.info("🔴 Inactive user found - ID: {}, Name: {}, Last Activity: {}", 
                            member.getMemberId(), member.getMemberName(), member.getLastviewDt());
                }
                
                log.info("Found {} inactive users to cleanup", inactiveMembers.size());
                
                // 일괄 오프라인 처리 (loginsts='N', using_menu='-')
                int updatedCount = memberMapper.updateInactiveMembersToOffline(OFFLINE_THRESHOLD_MINUTES);
                
                // 메모리 캐시에서도 제거
                for (Member member : inactiveMembers) {
                    onlineUsers.remove(member.getOid());
                }
                
                log.info("✅ Successfully cleaned up {} inactive users from DB and memory", updatedCount);
            } else {
                log.debug("✨ No inactive users found");
            }
        } catch (Exception e) {
            log.error("❌ Failed to cleanup inactive users from DB", e);
        }
    }
    
    private OnlineUserRes convertToResponse(OnlineUserInfo userInfo) {
        OnlineUserRes response = new OnlineUserRes();
        response.setMemberOid(userInfo.getMemberOid());
        response.setLastActiveTime(userInfo.getLastActiveTime());
        response.setCurrentPage(userInfo.getCurrentPage());
        response.setIsOnline(true);
        // memberName은 필요시 Member 테이블에서 조회하여 설정
        return response;
    }
    
    private OnlineUserRes convertMemberToResponse(Member member) {
        OnlineUserRes response = new OnlineUserRes();
        response.setMemberOid(member.getOid());
        response.setMemberName(member.getMemberName());
        response.setLastActiveTime(member.getLastviewDt());
        response.setIsOnline("Y".equals(member.getLoginsts()));
        return response;
    }
    
    // 내부 클래스
    private static class OnlineUserInfo {
        private Integer memberOid;
        private LocalDateTime lastActiveTime;
        private String currentPage;
        
        // getters and setters
        public Integer getMemberOid() { return memberOid; }
        public void setMemberOid(Integer memberOid) { this.memberOid = memberOid; }
        public LocalDateTime getLastActiveTime() { return lastActiveTime; }
        public void setLastActiveTime(LocalDateTime lastActiveTime) { this.lastActiveTime = lastActiveTime; }
        public String getCurrentPage() { return currentPage; }
        public void setCurrentPage(String currentPage) { this.currentPage = currentPage; }
    }
}