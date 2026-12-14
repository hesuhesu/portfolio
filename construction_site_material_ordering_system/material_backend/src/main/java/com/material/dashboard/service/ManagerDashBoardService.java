package com.material.dashboard.service;

import com.material.dashboard.dto.*;
import com.material.dashboard.dto.res.*;
import com.material.material.mapper.MaterialMapper;
import com.material.material.mapper.MaterialRequestMapper;
import com.material.purchase.mapper.PurchaseMapper;
import com.material.site.mapper.SiteMapper;
import com.material.team.mapper.TeamMapper;
import com.material.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Month;
import java.util.List;

import static com.material.common.exception.enums.ExceptionEnum.STATE_NOT_ALLOWED;

@Service
@RequiredArgsConstructor
@Slf4j
public class ManagerDashBoardService {
    private final SiteMapper siteMapper;
    private final MaterialRequestMapper materialRequestMapper;
    private final PurchaseMapper purchaseMapper;
    private final TeamMapper teamMapper;
    private final MaterialMapper materialMapper;


    @Transactional(readOnly = true)
    public MaterialRequestOverviewRes getMaterialRequestOverview(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        MaterialRequestStatsData materialRequestStatsData = materialRequestMapper.getMaterialStats(siteId, todayStart);
        PurchaseRequestStatsData purchaseRequestStatsData = purchaseMapper.getPurchaseStats(siteId, todayStart);
        
        // null 체크 및 기본값 설정 (객체와 필드 모두 체크)
        long materialRequestCount = (materialRequestStatsData != null && materialRequestStatsData.getRequestCount() != null) ? materialRequestStatsData.getRequestCount() : 0L;
        long yesterdayMaterialRequestCount = (materialRequestStatsData != null && materialRequestStatsData.getYesterdayRequestCount() != null) ? materialRequestStatsData.getYesterdayRequestCount() : 0L;

        long purchaseRequestCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getRequestCount() != null) ? purchaseRequestStatsData.getRequestCount() : 0L;
        long yesterdayPurchaseRequestCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getYesterdayRequestCount() != null) ? purchaseRequestStatsData.getYesterdayRequestCount() : 0L;

        long orderedCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getOrderedCount() != null) ? purchaseRequestStatsData.getOrderedCount() : 0L;
        long yesterdayOrderedCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getYesterdayOrderedCount() != null) ? purchaseRequestStatsData.getYesterdayOrderedCount() : 0L;

        long materialPaymentCount = (materialRequestStatsData != null && materialRequestStatsData.getPaymentCount() != null) ? materialRequestStatsData.getPaymentCount() : 0L;
        long yesterdayMaterialPaymentCount = (materialRequestStatsData != null && materialRequestStatsData.getYesterdayPaymentCount() != null) ? materialRequestStatsData.getYesterdayPaymentCount() : 0L;

        long purchasePaymentCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getPaymentCount() != null) ? purchaseRequestStatsData.getPaymentCount() : 0L;
        long yesterdayPurchasePaymentCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getYesterdayPaymentCount() != null) ? purchaseRequestStatsData.getYesterdayPaymentCount() : 0L;

        long materialCancelCount = (materialRequestStatsData != null && materialRequestStatsData.getCancelCount() != null) ? materialRequestStatsData.getCancelCount() : 0L;
        long yesterdayMaterialCancelCount = (materialRequestStatsData != null && materialRequestStatsData.getYesterdayCancelCount() != null) ? materialRequestStatsData.getYesterdayCancelCount() : 0L;

        long purchaseCancelCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getCancelCount() != null) ? purchaseRequestStatsData.getCancelCount() : 0L;
        long yesterdayPurchaseCancelCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getYesterdayCancelCount() != null) ? purchaseRequestStatsData.getYesterdayCancelCount() : 0L;

        long materialReturnedCount = (materialRequestStatsData != null && materialRequestStatsData.getReturnedCount() != null) ? materialRequestStatsData.getReturnedCount() : 0L;
        long yesterdayMaterialReturnedCount = (materialRequestStatsData != null && materialRequestStatsData.getYesterdayReturnedCount() != null) ? materialRequestStatsData.getYesterdayReturnedCount() : 0L;

        long purchaseReturnedCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getReturnedCount() != null) ? purchaseRequestStatsData.getReturnedCount() : 0L;
        long yesterdayPurchaseReturnedCount = (purchaseRequestStatsData != null && purchaseRequestStatsData.getYesterdayReturnedCount() != null) ? purchaseRequestStatsData.getYesterdayReturnedCount() : 0L;
        
        return MaterialRequestOverviewRes.builder()
                .materialRequestCount(materialRequestCount)
                .yesterdayMaterialRequestCount(yesterdayMaterialRequestCount)
                .purchaseRequestCount(purchaseRequestCount)
                .yesterdayPurchaseRequestCount(yesterdayPurchaseRequestCount)
                .orderedCount(orderedCount)
                .yesterdayOrderedCount(yesterdayOrderedCount)
                .paymentCount(materialPaymentCount + purchasePaymentCount)
                .yesterdayPaymentCount(yesterdayMaterialPaymentCount + yesterdayPurchasePaymentCount)
                .cancelCount(materialCancelCount + purchaseCancelCount)
                .yesterdayCancelCount(yesterdayMaterialCancelCount + yesterdayPurchaseCancelCount)
                .returnedCount(materialReturnedCount + purchaseReturnedCount)
                .yesterdayReturnedCount(yesterdayMaterialReturnedCount + yesterdayPurchaseReturnedCount)
                .build();
    }

    @Transactional(readOnly = true)
    public MemberOverviewRes getMemberOverview(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        SiteManagerStatsData siteManagerStatsData = siteMapper.getSiteManagerStats(siteId, todayStart);
        TeamMemberStatsData teamMemberStatsData = teamMapper.getTeamMemberStats(siteId, todayStart);
        TeamStatsData teamStatsData = teamMapper.getTeamCount(siteId, todayStart);

        // null 체크 및 기본값 설정 (객체와 필드 모두 체크)
        long level3UserCount = (siteManagerStatsData != null && siteManagerStatsData.getLevel3UserCount() != null) ? siteManagerStatsData.getLevel3UserCount() : 0L;
        long yesterdayLevel3UserCount = (siteManagerStatsData != null && siteManagerStatsData.getYesterdayLevel3UserCount() != null) ? siteManagerStatsData.getYesterdayLevel3UserCount() : 0L;

        long level4UserCount = (siteManagerStatsData != null && siteManagerStatsData.getLevel4UserCount() != null) ? siteManagerStatsData.getLevel4UserCount() : 0L;
        long yesterdayLevel4UserCount = (siteManagerStatsData != null && siteManagerStatsData.getYesterdayLevel4UserCount() != null) ? siteManagerStatsData.getYesterdayLevel4UserCount() : 0L;

        long level5UserCount = (teamMemberStatsData != null && teamMemberStatsData.getLevel5UserCount() != null) ? teamMemberStatsData.getLevel5UserCount() : 0L;
        long yesterdayLevel5UserCount = (teamMemberStatsData != null && teamMemberStatsData.getYesterdayLevel5UserCount() != null) ? teamMemberStatsData.getYesterdayLevel5UserCount() : 0L;

        long siteWaitingCount = (siteManagerStatsData != null && siteManagerStatsData.getWaitingCount() != null) ? siteManagerStatsData.getWaitingCount() : 0L;
        long yesterdaySiteWaitingCount = (siteManagerStatsData != null && siteManagerStatsData.getYesterdayWaitingCount() != null) ? siteManagerStatsData.getYesterdayWaitingCount() : 0L;

        long teamWaitingCount = (teamMemberStatsData != null && teamMemberStatsData.getWaitingCount() != null) ? teamMemberStatsData.getWaitingCount() : 0L;
        long yesterdayTeamWaitingCount = (teamMemberStatsData != null && teamMemberStatsData.getYesterdayWaitingCount() != null) ? teamMemberStatsData.getYesterdayWaitingCount() : 0L;

        long siteReturnedCount = (siteManagerStatsData != null && siteManagerStatsData.getReturnedCount() != null) ? siteManagerStatsData.getReturnedCount() : 0L;
        long yesterdaySiteReturnedCount = (siteManagerStatsData != null && siteManagerStatsData.getYesterdayReturnedCount() != null) ? siteManagerStatsData.getYesterdayReturnedCount() : 0L;

        long teamReturnedCount = (teamMemberStatsData != null && teamMemberStatsData.getReturnedCount() != null) ? teamMemberStatsData.getReturnedCount() : 0L;
        long yesterdayTeamReturnedCount = (teamMemberStatsData != null && teamMemberStatsData.getYesterdayReturnedCount() != null) ? teamMemberStatsData.getYesterdayReturnedCount() : 0L;

        return MemberOverviewRes.builder()
                .level3UserCount(level3UserCount)
                .yesterdayLevel3UserCount(yesterdayLevel3UserCount)
                .level4UserCount(level4UserCount)
                .yesterdayLevel4UserCount(yesterdayLevel4UserCount)
                .level5UserCount(level5UserCount)
                .yesterdayLevel5UserCount(yesterdayLevel5UserCount)
                .teamCount(teamStatsData != null && teamStatsData.getTeamCount() != null ? teamStatsData.getTeamCount() : 0L)
                .yesterdayTeamCount(teamStatsData != null && teamStatsData.getYesterdayTeamCount() != null ? teamStatsData.getYesterdayTeamCount() : 0L)
                .waitingCount(siteWaitingCount + teamWaitingCount)
                .yesterdayWaitingCount(yesterdaySiteWaitingCount + yesterdayTeamWaitingCount)
                .returnedCount(siteReturnedCount + teamReturnedCount)
                .yesterdayReturnedCount(yesterdaySiteReturnedCount + yesterdayTeamReturnedCount)
                .build();
    }

    @Transactional(readOnly = true)
    public OverlapRequestRes getOverlapRequestOverview(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        OverlapRequestRes mrRes =  materialRequestMapper.getOverlapRequestOverview(siteId, yesterdayStart, todayStart);
        OverlapRequestRes prRes = purchaseMapper.getOverlapRequestOverview(siteId, yesterdayStart, todayStart);
        return OverlapRequestRes.builder()
                .yesterdayOverlapRequestAmount(mrRes.getYesterdayOverlapRequestAmount() + prRes.getYesterdayOverlapRequestAmount())
                .yesterdayOverlapRequestCount(mrRes.getYesterdayOverlapRequestCount() + prRes.getYesterdayOverlapRequestCount())
                .build();
    }

    @Transactional(readOnly = true)
    public TotalMaterialDataPriceRes getTotalMaterialDataPrice(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        return materialMapper.getTotalMaterialDataPrice(siteId, yesterdayStart, todayStart);
    }

    @Transactional(readOnly = true)
    public List<OverPaymentOverviewRes> getOverPaymentOverview(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        
        List<OverPaymentOverviewRes> result = materialMapper.getOverPaymentOverview(siteId, yesterdayStart, todayStart);
        
        // 데이터가 없을 때 기본값 반환
        if (result == null || result.isEmpty()) {
            log.warn("과지급 개요 데이터가 없음 - 기본값 반환");
            return List.of(
                OverPaymentOverviewRes.builder()
                    .yesterdayOverPaymentCount(0L)
                    .theDayBeforeYesterdayOverPaymentCount(0L)
                    .yesterdayOverPaymentAmount(0L)
                    .theDayBeforeYesterdayOverPaymentAmount(0L)
                    .build()
            );
        }

        log.warn("과지급 개요 데이터 {}개 반환", result.size());
        return result;
    }

    @Transactional(readOnly = true)
    public TotalRequestRes getTotalRequest(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        TotalMaterialRequestData totalMaterialRequestData = materialRequestMapper.getTotalMaterialRequest(yesterdayStart, todayStart, siteId);
        TotalPurchaseRequestData totalPurchaseRequestData = purchaseMapper.getTotalPurchaseRequest(yesterdayStart, todayStart, siteId);
        
        // null 체크 및 기본값 설정 (객체와 필드 모두 체크)
        long yesterdayMaterialRequestCount = 0L;
        long yesterdayPurchaseRequestCount = 0L;
        
        if (totalMaterialRequestData != null) {
            yesterdayMaterialRequestCount = (totalMaterialRequestData.getYesterdayTotalMaterialRequestCount() != null) ? 
                totalMaterialRequestData.getYesterdayTotalMaterialRequestCount() : 0L;
        }
        
        if (totalPurchaseRequestData != null) {
            yesterdayPurchaseRequestCount = (totalPurchaseRequestData.getYesterdayTotalPurchaseRequestCount() != null) ? 
                totalPurchaseRequestData.getYesterdayTotalPurchaseRequestCount() : 0L;
        }
        
        return TotalRequestRes.builder()
                .yesterdayTotalRequest(yesterdayMaterialRequestCount + yesterdayPurchaseRequestCount)
                .build();
    }

    @Transactional(readOnly = true)
    public TotalPaymentAmountRes getTotalPayment(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        TotalMaterialRequestPaymentAmountData totalMaterialRequestPaymentAmountData = materialRequestMapper.getTotalMaterialRequestPaymentAmount(yesterdayStart, todayStart, siteId);
        TotalPurchaseRequestPaymentAmountData totalPurchaseRequestPaymentAmountData = purchaseMapper.getTotalPurchaseRequestPaymentAmount(yesterdayStart, todayStart, siteId);
        
        // null 체크 및 기본값 설정 (객체와 필드 모두 체크)
        long yesterdayMaterialAmount = 0L;
        long yesterdayPurchaseAmount = 0L;
        
        if (totalMaterialRequestPaymentAmountData != null) {
            yesterdayMaterialAmount = (totalMaterialRequestPaymentAmountData.getYesterdayTotalMaterialRequestPaymentAmount() != null) ? 
                totalMaterialRequestPaymentAmountData.getYesterdayTotalMaterialRequestPaymentAmount() : 0L;
        }
        
        if (totalPurchaseRequestPaymentAmountData != null) {
            yesterdayPurchaseAmount = (totalPurchaseRequestPaymentAmountData.getYesterdayTotalPurchaseRequestPaymentAmount() != null) ? 
                totalPurchaseRequestPaymentAmountData.getYesterdayTotalPurchaseRequestPaymentAmount() : 0L;
        }
        
        return TotalPaymentAmountRes.builder()
                .yesterdayTotalPaymentAmount(yesterdayMaterialAmount + yesterdayPurchaseAmount)
                .build();
    }

    @Transactional(readOnly = true)
    public List<YearlyMaterialOverviewRes> getYearlyMaterialStats(LoginRes user, int year, Long siteId) {
        return materialMapper.getYearlyMaterialStats(LocalDate.of(year, Month.JANUARY, 1), LocalDate.of(year + 1, Month.JANUARY, 1), siteId);
    }

    @Transactional(readOnly = true)
    public List<OverPaymentPerCategoryRes> getOverPaymentPerCategory(LoginRes user, Long siteId) {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        
        List<OverPaymentPerCategoryRes> result = materialMapper.getOverPaymentPerCategory(siteId, todayStart, yesterdayStart);
        
        // 데이터가 없을 때 기본 메시지 반환
        if (result == null || result.isEmpty()) {
            log.warn("과지급 카테고리 데이터가 없음 - 기본 메시지 반환");
            return List.of(
                OverPaymentPerCategoryRes.builder()
                    .category1("데이터 없음")
                    .totalPaymentCount(0L)
                    .totalInitialQty(0L)
                    .build()
            );
        }

        log.warn("과지급 카테고리 데이터 {}개 반환", result.size());
        return result;
    }
}
