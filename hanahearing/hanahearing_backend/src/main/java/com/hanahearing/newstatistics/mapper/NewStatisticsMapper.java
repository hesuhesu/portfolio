package com.hanahearing.newstatistics.mapper;

import com.hanahearing.domain.NewStatistics;
import com.hanahearing.domain.NewStatisticsAd;
import com.hanahearing.domain.NewStatisticsAdSub;
import com.hanahearing.newstatistics.dto.model.DownloadNewStatisticsAdRow;
import com.hanahearing.newstatistics.dto.model.DownloadNewStatisticsCostRow;
import com.hanahearing.newstatistics.dto.model.GetNewStatisticsItem;
import com.hanahearing.newstatistics.dto.model.NewStatisticsItemData;
import com.hanahearing.newstatistics.dto.model.StatDetailAdRowData;
import com.hanahearing.newstatistics.dto.model.StatSummaryAdData;
import com.hanahearing.newstatistics.dto.request.GetCenterCompareReq;
import com.hanahearing.newstatistics.dto.request.GetCenterDetailReq;
import com.hanahearing.newstatistics.dto.request.GetFranchiseAvgChartReq;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsChartReq;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsReq;
import com.hanahearing.newstatistics.dto.response.AdMonthlyTrendItem;
import com.hanahearing.newstatistics.dto.response.AdPlatformTotalItem;
import com.hanahearing.newstatistics.dto.response.CenterCompareItem;
import com.hanahearing.newstatistics.dto.response.CenterDetailItem;
import com.hanahearing.newstatistics.dto.response.FranchiseAvgChartItem;
import com.hanahearing.newstatistics.dto.response.HqMonitoringItem;
import com.hanahearing.newstatistics.dto.response.HqProfitItem;
import com.hanahearing.newstatistics.dto.response.HqRevenueChartItem;
import com.hanahearing.newstatistics.dto.model.ProfitAnalysisRawItem;
import com.hanahearing.newstatistics.dto.request.GetProfitAnalysisReq;
import com.hanahearing.newstatistics.dto.response.MonthlyCostTrendItem;
import com.hanahearing.newstatistics.dto.response.NewStatisticsSummaryResponse;
import java.time.LocalDate;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface NewStatisticsMapper {

	void insertNewStatistics(NewStatistics newStatistics);

	int countByFranchiseIdAndBaseAt(@Param("franchiseId") Long franchiseId,
			@Param("baseAt") LocalDate baseAt);

	Long selectIdByFranchiseIdAndBaseAt(@Param("franchiseId") Long franchiseId,
			@Param("baseAt") LocalDate baseAt);

	void insertNewStatisticsAd(NewStatisticsAd newStatisticsAd);

	void insertNewStatisticsAdSub(NewStatisticsAdSub newStatisticsAdSub);

	List<GetNewStatisticsItem> selectStatisticsSummary(GetNewStatisticsReq req);

	int countStatisticsSummary(GetNewStatisticsReq req);

	void updateNewStatistics(NewStatistics newStatistics);

	void deleteNewStatisticsAdSubByStatisticsId(@Param("newStatisticsId") Long newStatisticsId);

	void deleteNewStatistics(@Param("newStatisticsId") Long newStatisticsId);

	void deleteNewStatisticsAdByStatisticsId(@Param("newStatisticsId") Long newStatisticsId);

	NewStatisticsItemData selectStatDetail(
			@Param("newStatisticsId") Long newStatisticsId);

	List<StatDetailAdRowData> selectStatDetailAdList(
			@Param("newStatisticsId") Long newStatisticsId);

	List<MonthlyCostTrendItem> selectMonthlyCostTrend(GetNewStatisticsChartReq req);

	List<CenterCompareItem> selectCenterCompare(GetCenterCompareReq req);

	int countCenterCompare(GetCenterCompareReq req);

	List<CenterDetailItem> selectCenterDetail(GetCenterDetailReq req);

	List<AdPlatformTotalItem> selectAdPlatformTotal(GetNewStatisticsChartReq req);

	List<AdMonthlyTrendItem> selectAdMonthlyTrend(GetNewStatisticsChartReq req);

	NewStatisticsSummaryResponse selectStatSummary(
			@Param("newStatisticsId") Long newStatisticsId);

	List<StatSummaryAdData> selectAdChannelPlatformSummary(
			@Param("newStatisticsId") Long newStatisticsId);

	// ===== Tab4: 본사 수익 분석 =====

	List<HqRevenueChartItem> selectHqRevenueChart(GetNewStatisticsChartReq req);

	List<HqProfitItem> selectHqProfitList(GetNewStatisticsChartReq req);

	List<HqMonitoringItem> selectHqMonitoringList(GetNewStatisticsChartReq req);

	// ===== Tab5: 점포별 평균 매출/순이익 비교 =====

	List<FranchiseAvgChartItem> selectFranchiseAvgSales(
			GetFranchiseAvgChartReq req);

	List<FranchiseAvgChartItem> selectFranchiseAvgNetProfit(
			GetFranchiseAvgChartReq req);

	// ===== Excel 업로드용 이름→ID 조회 =====

	Long selectFranchiseIdByCenterName(@Param("centerName") String centerName);

	Long selectChannelIdByName(@Param("name") String name);

	Long selectPlatformIdByChannelAndName(
			@Param("channelId") Long channelId, @Param("name") String name);

	// ===== Tab6: 손익분석 =====

	List<ProfitAnalysisRawItem> selectProfitAnalysis(
			GetProfitAnalysisReq req);

	// ===== Excel 다운로드용 =====

	List<DownloadNewStatisticsCostRow> selectCostRowsForDownload(
			@Param("startAt") String startAt,
			@Param("endAt") String endAt,
			@Param("franchiseId") Long franchiseId);

	List<DownloadNewStatisticsAdRow> selectAdRowsForDownload(
			@Param("startAt") String startAt,
			@Param("endAt") String endAt,
			@Param("franchiseId") Long franchiseId);
}
