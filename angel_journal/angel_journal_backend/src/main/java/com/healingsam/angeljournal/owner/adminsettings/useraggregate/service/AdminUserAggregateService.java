package com.healingsam.angeljournal.owner.adminsettings.useraggregate.service;

import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.req.AdminUserAggregateSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.AdminUserAggregateSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateDailyLogRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateRealtimeUserRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateRegionDataRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.dto.res.UserAggregateStatSummaryRes;
import com.healingsam.angeljournal.owner.adminsettings.useraggregate.mapper.AdminUserAggregateMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 관리자 접속자 집계 Service
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AdminUserAggregateService {

    private final AdminUserAggregateMapper adminUserAggregateMapper;
    private final ExecutorService executorService = Executors.newFixedThreadPool(4);

    /**
     * 접속자 집계 통계 조회
     *
     * @param request 검색 조건
     * @return 4개 테이블 데이터 통합 응답
     */
    public AdminUserAggregateSearchWrapperRes findUserAggregateStats(AdminUserAggregateSearchReq request) {
        log.info("접속자 집계 통계 조회 시작 - term: {}, useGender: {}, 기간: {} ~ {}",
                request.getTerm(), request.getUseGender(), request.getFromDate(), request.getToDate());

        long startTime = System.currentTimeMillis();

        try {
            // 병렬로 4개의 쿼리 실행
            CompletableFuture<List<UserAggregateRegionDataRes>> regionStatsFuture = 
                CompletableFuture.supplyAsync(() -> {
                    try {
                        List<UserAggregateRegionDataRes> regionStats = adminUserAggregateMapper.selectRegionStats(request);
                        log.debug("지역별 통계 조회 결과: {} 건", regionStats != null ? regionStats.size() : 0);
                        
                        // 실시간 조회이고 성별 구분을 사용하는 경우, 성별 정보를 별도로 조회
                        if ("R".equals(request.getTerm()) && request.getUseGender() && regionStats != null) {
                            regionStats = processRealtimeGenderData(regionStats, request);
                        }
                        
                        // 날짜 문자열 생성 (YYYY년 MM월 DD일 형식)
                        if (regionStats != null) {
                            regionStats.forEach(UserAggregateRegionDataRes::buildDateStr);
                        }
                        return regionStats;
                    } catch (Exception e) {
                        log.error("지역별 통계 조회 실패", e);
                        return null;
                    }
                }, executorService);

            CompletableFuture<UserAggregateStatSummaryRes> statSummaryFuture = 
                CompletableFuture.supplyAsync(() -> {
                    try {
                        UserAggregateStatSummaryRes statSummary = getStatSummaryWithCache();
                        log.debug("접속자 현황 요약: 금일 {} / 전일 {} / 현재월 {} / 올해 {} / 계 {}",
                                statSummary.getTodayVisitors(), statSummary.getYesterdayVisitors(),
                                statSummary.getThisMonthVisitors(), statSummary.getThisYearVisitors(),
                                statSummary.getTotalVisitors());
                        return statSummary;
                    } catch (Exception e) {
                        log.error("접속자 현황 요약 조회 실패", e);
                        return UserAggregateStatSummaryRes.initializeDefault();
                    }
                }, executorService);

            CompletableFuture<List<UserAggregateRealtimeUserRes>> realtimeUsersFuture = 
                CompletableFuture.supplyAsync(() -> {
                    try {
                        if ("R".equals(request.getTerm())) {
                            List<UserAggregateRealtimeUserRes> realtimeUsers = adminUserAggregateMapper.selectRealtimeUsers();
                            for(UserAggregateRealtimeUserRes us: realtimeUsers) {
                                if (us.getCurrentPage() != null) {
                                    us.setCurrentUpperMenu(us.getCurrentPage().getUpperMenu());
                                    us.setCurrentSubMenu(us.getCurrentPage().getSubMenu());
                                }
                            }
                            log.debug("실시간 접속자: {} 명", realtimeUsers != null ? realtimeUsers.size() : 0);
                            return realtimeUsers;
                        }
                        return null;
                    } catch (Exception e) {
                        log.error("실시간 접속자 조회 실패", e);
                        return null;
                    }
                }, executorService);

            CompletableFuture<List<UserAggregateDailyLogRes>> dailyLogsFuture = 
                CompletableFuture.supplyAsync(() -> {
                    try {
                        List<UserAggregateDailyLogRes> dailyLogs = adminUserAggregateMapper.selectDailyLogs(request);
                        log.debug("일일 접속 집계: {} 건", dailyLogs != null ? dailyLogs.size() : 0);
                        return dailyLogs;
                    } catch (Exception e) {
                        log.error("일일 접속 집계 조회 실패", e);
                        return null;
                    }
                }, executorService);

            // 모든 비동기 작업 완료 대기
            CompletableFuture<Void> allFutures = CompletableFuture.allOf(
                regionStatsFuture, statSummaryFuture, realtimeUsersFuture, dailyLogsFuture);

            allFutures.join(); // 모든 작업 완료까지 대기

            // 결과 수집
            List<UserAggregateRegionDataRes> regionStats = adminUserAggregateMapper.selectRegionStats2(request);
            UserAggregateStatSummaryRes statSummary = statSummaryFuture.get();
            List<UserAggregateRealtimeUserRes> realtimeUsers = realtimeUsersFuture.get();
            List<UserAggregateDailyLogRes> dailyLogs = dailyLogsFuture.get();

            // 합계 계산
            UserAggregateRegionDataRes regionSummary = calculateRegionSummary(regionStats, request.getUseGender());

            // WrapperRes 생성 및 반환
            AdminUserAggregateSearchWrapperRes response = AdminUserAggregateSearchWrapperRes.builder()
                .regionStats(regionStats)
                .regionStatsSummary(regionSummary)
                .statSummary(statSummary)
                .realtimeUsers(realtimeUsers)
                .dailyLogs(dailyLogs)
                .useGender(request.getUseGender())
                .build();

            long endTime = System.currentTimeMillis();
            log.info("접속자 집계 통계 조회 완료 - 소요시간: {}ms", endTime - startTime);
            return response;

        } catch (Exception e) {
            log.error("접속자 집계 통계 조회 실패", e);
            throw new RuntimeException("접속자 집계 통계 조회 실패", e);
        }
    }

    /**
     * 지역별 통계 합계 계산
     *
     * @param regionStats 지역별 통계 목록
     * @param useGender   성별 구분 사용 여부
     * @return 합계 데이터
     */
    /**
     * 접속자 현황 요약 조회 (캐시 적용)
     * 5분간 캐시 유지
     */
    @Cacheable(value = "statSummary", unless = "#result == null")
    public UserAggregateStatSummaryRes getStatSummaryWithCache() {
        UserAggregateStatSummaryRes statSummary = adminUserAggregateMapper.selectStatSummary();
        if (statSummary == null) {
            statSummary = UserAggregateStatSummaryRes.initializeDefault();
        }
        return statSummary;
    }

    /**
     * 실시간 접속자의 성별 데이터 처리 (크로스 스키마 대응)
     * 
     * @param regionStats 지역별 통계 목록
     * @param request 검색 조건
     * @return 성별 정보가 포함된 지역별 통계 목록
     */
    private List<UserAggregateRegionDataRes> processRealtimeGenderData(
            List<UserAggregateRegionDataRes> regionStats, AdminUserAggregateSearchReq request) {
        
        try {
            // 1. 실시간 접속자 목록 조회 (개별 사용자 정보)
            List<Map<String, Object>> realtimeUserList = adminUserAggregateMapper.selectRealtimeUserList(request);
            
            if (realtimeUserList.isEmpty()) {
                return regionStats;
            }

            // 2. bang_1004_member_oid 목록 추출
            List<Integer> memberOids = realtimeUserList.stream()
                .map(user -> (Integer) user.get("memberOid"))
                .filter(oid -> oid != null)
                .distinct()
                .collect(Collectors.toList());

            if (memberOids.isEmpty()) {
                return regionStats;
            }

            // 3. g5_member 테이블에서 성별 정보 조회 (다른 스키마)
            List<Map<String, Object>> genderInfoList = adminUserAggregateMapper.selectGenderInfoByOids(memberOids);
            Map<Integer, String> genderMap = genderInfoList.stream()
                .collect(Collectors.toMap(
                    map -> (Integer) map.get("memberOid"),
                    map -> (String) map.get("gender"),
                    (existing, replacement) -> existing
                ));

            // 4. 지역별 성별 통계 계산
            Map<String, Map<String, Integer>> regionGenderCount = realtimeUserList.stream()
                .filter(user -> user.get("memberOid") != null)
                .collect(Collectors.groupingBy(
                    user -> user.get("region01") + "|" + user.get("region02"),
                    Collectors.groupingBy(
                        user -> {
                            Integer memberOid = (Integer) user.get("memberOid");
                            String gender = genderMap.get(memberOid);
                            return gender != null ? gender : "UNKNOWN";
                        },
                        Collectors.collectingAndThen(Collectors.counting(), Math::toIntExact)
                    )
                ));

            // 5. 지역별 통계에 성별 정보 적용
            return regionStats.stream().map(stat -> {
                String regionKey = stat.getRegion01() + "|" + stat.getRegion02();
                Map<String, Integer> genderCount = regionGenderCount.get(regionKey);
                
                if (genderCount != null && request.getUseGender()) {
                    int maleCount = genderCount.getOrDefault("M", 0);
                    int femaleCount = genderCount.getOrDefault("F", 0);
                    
                    stat.setMale(maleCount);
                    stat.setFemale(femaleCount);
                    stat.setTotal(maleCount + femaleCount);
                }
                return stat;
            }).collect(Collectors.toList());

        } catch (Exception e) {
            log.error("실시간 성별 데이터 처리 실패", e);
            return regionStats;
        }
    }

    /**
     * 지역별 통계 합계 계산
     *
     * @param regionStats 지역별 통계 목록
     * @param useGender   성별 구분 사용 여부
     * @return 합계 데이터
     */
    private UserAggregateRegionDataRes calculateRegionSummary(
            List<UserAggregateRegionDataRes> regionStats,
            Boolean useGender) {

        if (regionStats == null || regionStats.isEmpty()) {
            return UserAggregateRegionDataRes.initializeSummary();
        }

        int totalMale = 0;
        int totalFemale = 0;
        int totalEtc = 0;
        int totalAll = 0;

        for (UserAggregateRegionDataRes stat : regionStats) {
            if (useGender != null && useGender) {
                totalMale += (stat.getMale() != null ? stat.getMale() : 0);
                totalFemale += (stat.getFemale() != null ? stat.getFemale() : 0);
                totalEtc += (stat.getEtc() != null ? stat.getEtc() : 0);
            }
            totalAll += (stat.getTotal() != null ? stat.getTotal() : 0);
        }

        return UserAggregateRegionDataRes.builder()
                .dateStr("합계")
                .region01("")
                .region02("")
                .male(useGender != null && useGender ? totalMale : null)
                .female(useGender != null && useGender ? totalFemale : null)
                .etc(useGender != null && useGender ? totalEtc : null)
                .total(totalAll)
                .build();
    }
}
