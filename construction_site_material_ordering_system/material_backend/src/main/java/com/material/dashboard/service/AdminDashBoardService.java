package com.material.dashboard.service;

import com.material.company.enums.CompanyStatus;
import com.material.company.mapper.CompanyMapper;
import com.material.dashboard.dto.TotalMaterialRequestData;
import com.material.dashboard.dto.TotalMaterialRequestPaymentAmountData;
import com.material.dashboard.dto.TotalPurchaseRequestData;
import com.material.dashboard.dto.TotalPurchaseRequestPaymentAmountData;
import com.material.dashboard.dto.res.*;
import com.material.inquiry.enums.InquiryStatus;
import com.material.inquiry.mapper.InquiryMapper;
import com.material.material.mapper.MaterialMapper;
import com.material.material.mapper.MaterialRequestMapper;
import com.material.member.enums.MemberStatus;
import com.material.member.mapper.MemberMapper;
import com.material.purchase.mapper.PurchaseMapper;
import com.material.site.enums.SiteStatus;
import com.material.site.mapper.SiteMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Month;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class AdminDashBoardService {
    private final CompanyMapper companyMapper;
    private final SiteMapper siteMapper;
    private final InquiryMapper inquiryMapper;
    private final MemberMapper memberMapper;
    private final MaterialRequestMapper materialRequestMapper;
    private final PurchaseMapper purchaseMapper;
    private final MaterialMapper materialMapper;

    @Transactional(readOnly = true)
    public UsageStatsRes getUsageStats() {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();

        Long usageCompanyCount = companyMapper.getCompanyCount(CompanyStatus.APPROVED.getStatusCode());
        Long activeSiteCount = siteMapper.getSiteCount(SiteStatus.ACTIVE.getStatusCode());
        Long waitingInquiryCount = inquiryMapper.getInquiryCount(InquiryStatus.WAITING.getStatusCode());
        Long yesterdayWaitingInquiryCount = inquiryMapper.getInquiryCountBefore(
                InquiryStatus.WAITING.getStatusCode(), todayStart);
        Long waitingCompanyCount = companyMapper.getCompanyCount(CompanyStatus.WAITING.getStatusCode());
        Long yesterdayWaitingCompanyCount = companyMapper.getCompanyCountBefore(
                CompanyStatus.WAITING.getStatusCode(), todayStart);
        Long usageMemberCount = memberMapper.getMemberCount(MemberStatus.APPROVED.getStatusCode());

        return UsageStatsRes.builder()
                .usageCompanyCount(usageCompanyCount)
                .activeSiteCount(activeSiteCount)
                .waitingInquiryCount(waitingInquiryCount)
                .yesterdayWaitingInquiryCount(yesterdayWaitingInquiryCount)
                .waitingCompanyCount(waitingCompanyCount)
                .yesterdayWaitingCompanyCount(yesterdayWaitingCompanyCount)
                .usageMemberCount(usageMemberCount)
                .build();
    }

    @Transactional(readOnly = true)
    public List<YearlyMemberCountRes> getYearlyMemberCount(int year) {
        return memberMapper.selectYearlyMonthlyMemberStats(LocalDate.of(year, Month.JANUARY, 1), LocalDate.of(year + 1, Month.JANUARY, 1));
    }

    @Transactional(readOnly = true)
    public TotalRequestRes getTotalRequest() {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        TotalMaterialRequestData totalMaterialRequestData = materialRequestMapper.getTotalMaterialRequest(yesterdayStart, todayStart, null);
        TotalPurchaseRequestData totalPurchaseRequestData = purchaseMapper.getTotalPurchaseRequest(yesterdayStart, todayStart, null);
        return TotalRequestRes.builder()
                .yesterdayTotalRequest(totalMaterialRequestData.getYesterdayTotalMaterialRequestCount() + totalPurchaseRequestData.getYesterdayTotalPurchaseRequestCount())
                .theDayBeforeYesterdayTotalRequest(totalMaterialRequestData.getTheDayBeforeYesterdayTotalMaterialRequestCount() + totalPurchaseRequestData.getTheDayBeforeYesterdayTotalPurchaseRequestCount())
                .build();
    }

    @Transactional(readOnly = true)
    public TotalPaymentAmountRes getTotalPayment() {
        LocalDate today = LocalDate.now();
        LocalDateTime todayStart = today.atStartOfDay();
        LocalDateTime yesterdayStart = today.minusDays(1).atStartOfDay();
        TotalMaterialRequestPaymentAmountData totalMaterialRequestPaymentAmountData = materialRequestMapper.getTotalMaterialRequestPaymentAmount(yesterdayStart, todayStart, null);
        TotalPurchaseRequestPaymentAmountData totalPurchaseRequestPaymentAmountData = purchaseMapper.getTotalPurchaseRequestPaymentAmount(yesterdayStart, todayStart, null);
        return TotalPaymentAmountRes.builder()
                .yesterdayTotalPaymentAmount(totalMaterialRequestPaymentAmountData.getYesterdayTotalMaterialRequestPaymentAmount() + totalPurchaseRequestPaymentAmountData.getYesterdayTotalPurchaseRequestPaymentAmount())
                .theDayBeforeYesterdayTotalPaymentAmount(totalMaterialRequestPaymentAmountData.getTheDayBeforeYesterdayTotalMaterialRequestPaymentAmount() + totalPurchaseRequestPaymentAmountData.getTheDayBeforeYesterdayTotalPurchaseRequestPaymentAmount())
                .build();
    }

    @Transactional(readOnly = true)
    public List<YearlyMaterialOverviewRes> getYearlyMaterialStats(int year) {
        return materialMapper.getYearlyMaterialStats(LocalDate.of(year, Month.JANUARY, 1), LocalDate.of(year + 1, Month.JANUARY, 1), null);
    }
}
