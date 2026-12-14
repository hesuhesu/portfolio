package com.hanahearing.newstatistics.service;

import com.hanahearing.common.utils.ExcelUtils;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.NewStatistics;
import com.hanahearing.domain.NewStatisticsAd;
import com.hanahearing.domain.NewStatisticsAdSub;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.InvalidFormException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.newstatistics.dto.model.DownloadNewStatisticsAdRow;
import com.hanahearing.newstatistics.dto.model.DownloadNewStatisticsCostRow;
import com.hanahearing.newstatistics.dto.model.GetNewStatisticsItem;
import com.hanahearing.newstatistics.dto.model.InsertNewStatisticsAdItem;
import com.hanahearing.newstatistics.dto.model.InsertNewStatisticsAdSubItem;
import com.hanahearing.newstatistics.dto.model.NewStatisticsAdItemData;
import com.hanahearing.newstatistics.dto.model.NewStatisticsAdSubItemData;
import com.hanahearing.newstatistics.dto.model.NewStatisticsItemData;
import com.hanahearing.newstatistics.dto.model.ProfitAnalysisRawItem;
import com.hanahearing.newstatistics.dto.model.StatDetailAdRowData;
import com.hanahearing.newstatistics.dto.model.StatSummaryAdData;
import com.hanahearing.newstatistics.dto.request.GetCenterCompareReq;
import com.hanahearing.newstatistics.dto.request.GetCenterDetailReq;
import com.hanahearing.newstatistics.dto.request.GetFranchiseAvgChartReq;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsChartReq;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsReq;
import com.hanahearing.newstatistics.dto.request.GetProfitAnalysisReq;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsReq;
import com.hanahearing.newstatistics.dto.response.AdChannelSummaryItem;
import com.hanahearing.newstatistics.dto.response.AdMonthlyTrendItem;
import com.hanahearing.newstatistics.dto.response.AdPlatformSummaryItem;
import com.hanahearing.newstatistics.dto.response.AdPlatformTotalItem;
import com.hanahearing.newstatistics.dto.response.CenterCompareItem;
import com.hanahearing.newstatistics.dto.response.CenterCompareRes;
import com.hanahearing.newstatistics.dto.response.CenterDetailItem;
import com.hanahearing.newstatistics.dto.response.FranchiseAvgChartItem;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsRes;
import com.hanahearing.newstatistics.dto.response.HqMonitoringItem;
import com.hanahearing.newstatistics.dto.response.HqMonitoringResponse;
import com.hanahearing.newstatistics.dto.response.HqProfitItem;
import com.hanahearing.newstatistics.dto.response.HqProfitResponse;
import com.hanahearing.newstatistics.dto.response.HqRevenueChartItem;
import com.hanahearing.newstatistics.dto.response.MonthlyCostTrendItem;
import com.hanahearing.newstatistics.dto.response.NewStatisticsSummaryResponse;
import com.hanahearing.newstatistics.dto.response.ProfitAnalysisItem;
import com.hanahearing.newstatistics.dto.response.UploadNewStatisticsRes;
import com.hanahearing.newstatistics.dto.response.UploadNewStatisticsRes.UploadFailItem;
import com.hanahearing.newstatistics.dto.response.UploadNewStatisticsRes.UploadSuccessItem;
import com.hanahearing.newstatistics.mapper.NewStatisticsMapper;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.usermodel.WorkbookFactory;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
@Slf4j
public class NewStatisticsService {

	private final NewStatisticsMapper newStatisticsMapper;

	private static final DateTimeFormatter BASE_AT_FORMATTER =
			DateTimeFormatter.ofPattern("yyyy-MM");

	/** 신규통계 목록 sortBy → SELECT alias (GROUP BY 후 ORDER BY) */
	private static final Map<String, String> NEW_STATISTICS_LIST_SORT = Map.ofEntries(
			Map.entry("franchiseName", ListSortUtils.text("franchise_name")),
			Map.entry("baseAt", "base_at"),
			Map.entry("saleAmount", "sale_amount"),
			Map.entry("purchaseAmount", "purchase_amount"),
			Map.entry("profitAmount", "(sale_amount - purchase_amount)"));

	private static final DataFormatter CELL_FORMATTER = new DataFormatter();

	// ===== 헤더 기반 컬럼 매핑 (확장 가능) =====

	private static final Map<String, String> COST_HEADER_MAP = Map.ofEntries(
			Map.entry("가맹점명", "franchiseName"),
			Map.entry("연월", "baseAt"),
			Map.entry("인건비1", "labor1"),
			Map.entry("인건비2", "labor2"),
			Map.entry("인건비3", "labor3"),
			Map.entry("인건비4", "labor4"),
			Map.entry("인건비5", "labor5"),
			Map.entry("인센티브1", "incentive1"),
			Map.entry("인센티브2", "incentive2"),
			Map.entry("인센티브3", "incentive3"),
			Map.entry("인센티브4", "incentive4"),
			Map.entry("인센티브5", "incentive5"),
			Map.entry("임차료", "rentExpense"),
			Map.entry("운영비", "operatingExpense"),
			Map.entry("차량비", "vehicleExpense"),
			Map.entry("복리후생", "employeeBenefitsExpense"),
			Map.entry("감가상각", "depreciationExpense"),
			Map.entry("기타", "etc")
	);

	private static final Map<String, String> AD_HEADER_MAP = Map.ofEntries(
			Map.entry("가맹점명", "franchiseName"),
			Map.entry("연월", "baseAt"),
			Map.entry("채널명", "channelName"),
			Map.entry("플랫폼명", "platformName"),
			Map.entry("금액", "price")
	);

	/**
	 * yyyy-MM 형식 문자열을 LocalDate(해당월 1일)로 변환
	 */
	private LocalDate parseBaseAt(String baseAt) {
		try {
			YearMonth yearMonth = YearMonth.parse(baseAt, BASE_AT_FORMATTER);
			return yearMonth.atDay(1);
		} catch (DateTimeParseException e) {
			throw new InvalidFormException("입력연월 형식이 올바르지 않습니다. (yyyy-MM)");
		}
	}

	@Transactional
	public void insertStat(InsertNewStatisticsReq req) {
		log.info("신규 통계 등록 시작 - franchiseId: {}, baseAt: {}",
				req.getFranchiseId(), req.getBaseAt());

		// 중복 체크 (franchise_id + base_at)
		LocalDate baseAt = parseBaseAt(req.getBaseAt());
		if (newStatisticsMapper.countByFranchiseIdAndBaseAt(
				req.getFranchiseId(), baseAt) > 0) {
			throw new CommonException(ExceptionCode.DUPLICATE_NEW_STATISTICS);
		}

		// 1. NewStatistics 저장
		NewStatistics newStatistics = NewStatistics.builder()
				.franchiseId(req.getFranchiseId())
				.baseAt(baseAt)
				.labor1(req.getLabor1())
				.labor2(req.getLabor2())
				.labor3(req.getLabor3())
				.labor4(req.getLabor4())
				.labor5(req.getLabor5())
				.incentive1(req.getIncentive1())
				.incentive2(req.getIncentive2())
				.incentive3(req.getIncentive3())
				.incentive4(req.getIncentive4())
				.incentive5(req.getIncentive5())
				.rentExpense(req.getRentExpense())
				.operatingExpense(req.getOperatingExpense())
				.vehicleExpense(req.getVehicleExpense())
				.employeeBenefitsExpense(req.getEmployeeBenefitsExpense())
				.depreciationExpense(req.getDepreciationExpense())
				.etc(req.getEtc())
				.franchiseManagementStaffCms(req.getFranchiseManagementStaffCms())
				.supervisorCms(req.getSupervisorCms())
				.anosOperatingCostCms(req.getAnosOperatingCostCms())
				.build();

		newStatisticsMapper.insertNewStatistics(newStatistics);

		log.info("신규 통계 메인 저장 완료 - newStatisticsId: {}",
				newStatistics.getNewStatisticsId());

		// 2. NewStatisticsAd + NewStatisticsAdSub 저장
		List<InsertNewStatisticsAdItem> adList = req.getAdList();
		if (adList != null && !adList.isEmpty()) {
			for (InsertNewStatisticsAdItem adItem : adList) {
				insertAdWithSubList(newStatistics.getNewStatisticsId(),
						adItem.getNewStatisticsChannelId(), adItem.getSubList());
			}
		}

		log.info("신규 통계 등록 완료 - newStatisticsId: {}",
				newStatistics.getNewStatisticsId());
	}

	/* 엑셀 업로드용 upsert — 기존 레코드가 있으면 비용+광고비 전체 교체 */
	private void upsertStat(Long existingId, InsertNewStatisticsReq req) {
		log.info("신규 통계 업데이트(업로드) 시작 - newStatisticsId: {}",
				existingId);

		// 1. NewStatistics 수정
		NewStatistics newStatistics = NewStatistics.builder()
				.newStatisticsId(existingId)
				.labor1(req.getLabor1())
				.labor2(req.getLabor2())
				.labor3(req.getLabor3())
				.labor4(req.getLabor4())
				.labor5(req.getLabor5())
				.incentive1(req.getIncentive1())
				.incentive2(req.getIncentive2())
				.incentive3(req.getIncentive3())
				.incentive4(req.getIncentive4())
				.incentive5(req.getIncentive5())
				.rentExpense(req.getRentExpense())
				.operatingExpense(req.getOperatingExpense())
				.vehicleExpense(req.getVehicleExpense())
				.employeeBenefitsExpense(req.getEmployeeBenefitsExpense())
				.depreciationExpense(req.getDepreciationExpense())
				.etc(req.getEtc())
				.franchiseManagementStaffCms(req.getFranchiseManagementStaffCms())
				.supervisorCms(req.getSupervisorCms())
				.anosOperatingCostCms(req.getAnosOperatingCostCms())
				.build();

		newStatisticsMapper.updateNewStatistics(newStatistics);

		// 2. 기존 광고비 삭제 (sub -> ad 순서)
		newStatisticsMapper.deleteNewStatisticsAdSubByStatisticsId(existingId);
		newStatisticsMapper.deleteNewStatisticsAdByStatisticsId(existingId);

		// 3. 광고비 재등록
		List<InsertNewStatisticsAdItem> adList = req.getAdList();
		if (adList != null && !adList.isEmpty()) {
			for (InsertNewStatisticsAdItem adItem : adList) {
				insertAdWithSubList(existingId,
						adItem.getNewStatisticsChannelId(), adItem.getSubList());
			}
		}

		log.info("신규 통계 업데이트(업로드) 완료 - newStatisticsId: {}",
				existingId);
	}

	private void insertAdWithSubList(Long newStatisticsId,
			Long channelId,
			List<InsertNewStatisticsAdSubItem> subList) {
		// 2-1. NewStatisticsAd 저장
		NewStatisticsAd ad = NewStatisticsAd.builder()
				.newStatisticsId(newStatisticsId)
				.newStatisticsChannelId(channelId)
				.build();

		newStatisticsMapper.insertNewStatisticsAd(ad);

		// 2-2. NewStatisticsAdSub 저장
		if (subList != null && !subList.isEmpty()) {
			for (InsertNewStatisticsAdSubItem subItem : subList) {
				NewStatisticsAdSub adSub = NewStatisticsAdSub.builder()
						.newStatisticsAdId(ad.getNewStatisticsAdId())
						.newStatisticsPlatformId(subItem.getNewStatisticsPlatformId())
						.price(subItem.getPrice())
						.build();

				newStatisticsMapper.insertNewStatisticsAdSub(adSub);
			}
		}
	}

	@Transactional(readOnly = true)
	public GetNewStatisticsRes getStat(GetNewStatisticsReq req) {
		log.info("신규 통계 조회 시작 - franchiseId: {}, startAt: {}, endAt: {}",
				req.getFranchiseId(), req.getStartAt(), req.getEndAt());

		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				NEW_STATISTICS_LIST_SORT,
				"base_at DESC"));

		int total = newStatisticsMapper.countStatisticsSummary(req);
		List<GetNewStatisticsItem> list =
				newStatisticsMapper.selectStatisticsSummary(req);

		for (GetNewStatisticsItem item : list) {
			BigDecimal profit =
					item.getSaleAmount().subtract(item.getPurchaseAmount());
			item.setProfitAmount(profit);
		}

		log.info("신규 통계 조회 완료 - franchiseId: {}, 결과 수: {}",
				req.getFranchiseId(), list.size());

		return GetNewStatisticsRes.builder()
				.list(list)
				.total((long) total)
				.build();
	}

	@Transactional(readOnly = true)
	public NewStatisticsItemData getStatDetail(Long newStatisticsId) {
		log.info("신규 통계 상세 조회 시작 - newStatisticsId: {}", newStatisticsId);

		NewStatisticsItemData detail =
				newStatisticsMapper.selectStatDetail(newStatisticsId);

		if (detail == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_NEW_STATISTICS);
		}

		// 광고비 데이터 조회 및 중첩 구조 조합
		List<StatDetailAdRowData> adRows =
				newStatisticsMapper.selectStatDetailAdList(newStatisticsId);
		detail.setAdList(composeAdList(adRows));

		log.info("신규 통계 상세 조회 완료 - newStatisticsId: {}", newStatisticsId);
		return detail;
	}

	private List<NewStatisticsAdItemData> composeAdList(
			List<StatDetailAdRowData> adRows) {
		Map<Long, NewStatisticsAdItemData> adMap = new LinkedHashMap<>();

		for (StatDetailAdRowData row : adRows) {
			// 채널(Ad) 레벨
			NewStatisticsAdItemData ad = adMap.computeIfAbsent(
					row.getNewStatisticsAdId(),
					k -> NewStatisticsAdItemData.builder()
							.newStatisticsAdId(row.getNewStatisticsAdId())
							.newStatisticsId(row.getNewStatisticsId())
							.newStatisticsChannelId(
									row.getNewStatisticsChannelId())
							.channelName(row.getChannelName())
							.totalAdPrice(0L)
							.subList(new ArrayList<>())
							.createdAt(row.getAdCreatedAt())
							.updatedAt(row.getAdUpdatedAt())
							.build());

			// 플랫폼(Sub) 레벨
			NewStatisticsAdSubItemData sub = NewStatisticsAdSubItemData.builder()
					.newStatisticsAdSubId(row.getNewStatisticsAdSubId())
					.newStatisticsAdId(row.getNewStatisticsAdId())
					.newStatisticsPlatformId(
							row.getNewStatisticsPlatformId())
					.platformName(row.getPlatformName())
					.channelName(row.getChannelName())
					.price(row.getPrice())
					.createdAt(row.getSubCreatedAt())
					.updatedAt(row.getSubUpdatedAt())
					.build();

			ad.getSubList().add(sub);

			Long price = row.getPrice() != null ? row.getPrice() : 0L;
			ad.setTotalAdPrice(ad.getTotalAdPrice() + price);
		}

		return new ArrayList<>(adMap.values());
	}

	@Transactional(readOnly = true)
	public NewStatisticsSummaryResponse getStatSummary(Long newStatisticsId) {
		log.info("신규 통계 비용 요약 조회 - newStatisticsId: {}",
				newStatisticsId);

		NewStatisticsSummaryResponse summary =
				newStatisticsMapper.selectStatSummary(newStatisticsId);
		if (summary == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_NEW_STATISTICS);
		}

		// 광고비 채널별/플랫폼별 그룹화
		List<StatSummaryAdData> adDataList =
				newStatisticsMapper.selectAdChannelPlatformSummary(
						newStatisticsId);
		summary.setAdChannelList(groupAdByChannel(adDataList));

		log.info("신규 통계 비용 요약 조회 완료 - newStatisticsId: {}, 채널 수: {}",
				newStatisticsId,
				summary.getAdChannelList() != null
						? summary.getAdChannelList().size() : 0);

		return summary;
	}

	private List<AdChannelSummaryItem> groupAdByChannel(
			List<StatSummaryAdData> adDataList) {
		Map<Long, AdChannelSummaryItem> channelMap = new LinkedHashMap<>();

		for (StatSummaryAdData row : adDataList) {
			AdChannelSummaryItem channel = channelMap.computeIfAbsent(
					row.getChannelId(),
					k -> AdChannelSummaryItem.builder()
							.channelId(row.getChannelId())
							.channelName(row.getChannelName())
							.totalPrice(0L)
							.platformList(new ArrayList<>())
							.build());

			AdPlatformSummaryItem platform = AdPlatformSummaryItem.builder()
					.platformId(row.getPlatformId())
					.platformName(row.getPlatformName())
					.price(row.getPrice())
					.build();
			channel.getPlatformList().add(platform);

			Long price = row.getPrice() != null ? row.getPrice() : 0L;
			channel.setTotalPrice(channel.getTotalPrice() + price);
		}

		return new ArrayList<>(channelMap.values());
	}

	@Transactional
	public void updateStat(Long newStatisticsId, UpdateNewStatisticsReq req) {
		log.info("신규 통계 수정 시작 - newStatisticsId: {}", newStatisticsId);

		// 1. 존재 여부 확인
		NewStatisticsItemData existing =
				newStatisticsMapper.selectStatDetail(newStatisticsId);
		if (existing == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_NEW_STATISTICS);
		}

		// 2. NewStatistics 수정
		NewStatistics newStatistics = NewStatistics.builder()
				.newStatisticsId(newStatisticsId)
				.labor1(req.getLabor1())
				.labor2(req.getLabor2())
				.labor3(req.getLabor3())
				.labor4(req.getLabor4())
				.labor5(req.getLabor5())
				.incentive1(req.getIncentive1())
				.incentive2(req.getIncentive2())
				.incentive3(req.getIncentive3())
				.incentive4(req.getIncentive4())
				.incentive5(req.getIncentive5())
				.rentExpense(req.getRentExpense())
				.operatingExpense(req.getOperatingExpense())
				.vehicleExpense(req.getVehicleExpense())
				.employeeBenefitsExpense(req.getEmployeeBenefitsExpense())
				.depreciationExpense(req.getDepreciationExpense())
				.etc(req.getEtc())
				.franchiseManagementStaffCms(req.getFranchiseManagementStaffCms())
				.supervisorCms(req.getSupervisorCms())
				.anosOperatingCostCms(req.getAnosOperatingCostCms())
				.build();

		newStatisticsMapper.updateNewStatistics(newStatistics);

		// 3. 기존 광고비 삭제 (sub -> ad 순서)
		newStatisticsMapper.deleteNewStatisticsAdSubByStatisticsId(newStatisticsId);
		newStatisticsMapper.deleteNewStatisticsAdByStatisticsId(newStatisticsId);

		// 4. 광고비 재등록
		List<InsertNewStatisticsAdItem> adList = req.getAdList();
		if (adList != null && !adList.isEmpty()) {
			for (InsertNewStatisticsAdItem adItem : adList) {
				insertAdWithSubList(newStatisticsId,
						adItem.getNewStatisticsChannelId(), adItem.getSubList());
			}
		}

		log.info("신규 통계 수정 완료 - newStatisticsId: {}", newStatisticsId);
	}

	@Transactional
	public void deleteStat(Long newStatisticsId) {
		log.info("신규 통계 삭제 시작 - newStatisticsId: {}", newStatisticsId);

		// 1. 존재 여부 확인
		NewStatisticsItemData existing =
				newStatisticsMapper.selectStatDetail(newStatisticsId);
		if (existing == null) {
			throw new CommonException(ExceptionCode.NOT_FOUND_NEW_STATISTICS);
		}

		// 2. 광고비 삭제 (sub -> ad 순서)
		newStatisticsMapper.deleteNewStatisticsAdSubByStatisticsId(newStatisticsId);
		newStatisticsMapper.deleteNewStatisticsAdByStatisticsId(newStatisticsId);

		// 3. 논리 삭제
		newStatisticsMapper.deleteNewStatistics(newStatisticsId);

		log.info("신규 통계 삭제 완료 - newStatisticsId: {}", newStatisticsId);
	}

	// ===== 엑셀 업로드 =====

	@Transactional
	public UploadNewStatisticsRes uploadExcel(MultipartFile file) {
		log.info("신규 통계 엑셀 업로드 시작 - 파일명: {}", file.getOriginalFilename());

		List<UploadSuccessItem> successList = new ArrayList<>();
		List<UploadFailItem> failList = new ArrayList<>();

		try (Workbook workbook = WorkbookFactory.create(file.getInputStream())) {
			// 시트1: 비용 파싱 → franchiseId + baseAt 단위로 그룹핑
			Map<String, InsertNewStatisticsReq> reqMap = parseCostSheet(
					workbook.getSheetAt(0), failList);

			// 시트2: 광고비 파싱 → reqMap에 adList append
			Sheet adSheet = workbook.getSheetAt(1);
			if (adSheet != null) {
				parseAdSheet(adSheet, reqMap, failList);
			}

			// DB upsert
			for (Entry<String, InsertNewStatisticsReq> entry : reqMap.entrySet()) {
				InsertNewStatisticsReq req = entry.getValue();
				String franchiseName = entry.getKey().split("\\|")[0];
				try {
					LocalDate baseAt = parseBaseAt(req.getBaseAt());
					Long existingId = newStatisticsMapper
							.selectIdByFranchiseIdAndBaseAt(
									req.getFranchiseId(), baseAt);

					String action;
					if (existingId != null) {
						upsertStat(existingId, req);
						action = "UPDATE";
					} else {
						insertStat(req);
						action = "INSERT";
					}

					successList.add(UploadSuccessItem.builder()
							.franchiseName(franchiseName)
							.baseAt(req.getBaseAt())
							.action(action)
							.build());
				} catch (CommonException e) {
					failList.add(UploadFailItem.builder()
							.franchiseName(franchiseName)
							.baseAt(req.getBaseAt())
							.reason(e.getMessage())
							.build());
				} catch (Exception e) {
					log.error("신규 통계 업로드 중 오류 - 키: {}",
							entry.getKey(), e);
					failList.add(UploadFailItem.builder()
							.franchiseName(franchiseName)
							.baseAt(req.getBaseAt())
							.reason("시스템 오류가 발생했습니다.")
							.build());
				}
			}
		} catch (Exception e) {
			log.error("엑셀 파일 파싱 실패", e);
			throw new InvalidFormException("엑셀 파일을 읽는 데 실패했습니다.");
		}

		log.info("신규 통계 엑셀 업로드 완료 - 성공: {}, 실패: {}",
				successList.size(), failList.size());

		return UploadNewStatisticsRes.builder()
				.successList(successList)
				.failList(failList)
				.build();
	}

	private Map<String, InsertNewStatisticsReq> parseCostSheet(
			Sheet sheet, List<UploadFailItem> failList) {
		Map<String, InsertNewStatisticsReq> reqMap = new LinkedHashMap<>();
		Map<String, Integer> colIndexMap = resolveColumnIndices(sheet, COST_HEADER_MAP);

		if (colIndexMap.isEmpty()) {
			return reqMap;
		}

		for (int rowIdx = 1; rowIdx <= sheet.getLastRowNum(); rowIdx++) {
			Row row = sheet.getRow(rowIdx);
			if (isRowEmpty(row)) {
				continue;
			}

			String franchiseName = getCellValue(row, colIndexMap, "franchiseName");
			String baseAt = getCellValue(row, colIndexMap, "baseAt");

			if (isBlank(franchiseName) || isBlank(baseAt)) {
				continue;
			}

			String key = franchiseName + "|" + baseAt;

			// 가맹점명 → franchiseId 변환
			Long franchiseId = newStatisticsMapper
					.selectFranchiseIdByCenterName(franchiseName);
			if (franchiseId == null) {
				failList.add(UploadFailItem.builder()
						.franchiseName(franchiseName)
						.baseAt(baseAt)
						.reason("존재하지 않는 가맹점명입니다.")
						.build());
				continue;
			}

			InsertNewStatisticsReq req = InsertNewStatisticsReq.builder()
					.franchiseId(franchiseId)
					.baseAt(baseAt)
					.labor1(parseLong(getCellValue(row, colIndexMap, "labor1")))
					.labor2(parseLong(getCellValue(row, colIndexMap, "labor2")))
					.labor3(parseLong(getCellValue(row, colIndexMap, "labor3")))
					.labor4(parseLong(getCellValue(row, colIndexMap, "labor4")))
					.labor5(parseLong(getCellValue(row, colIndexMap, "labor5")))
					.incentive1(parseLong(getCellValue(row, colIndexMap, "incentive1")))
					.incentive2(parseLong(getCellValue(row, colIndexMap, "incentive2")))
					.incentive3(parseLong(getCellValue(row, colIndexMap, "incentive3")))
					.incentive4(parseLong(getCellValue(row, colIndexMap, "incentive4")))
					.incentive5(parseLong(getCellValue(row, colIndexMap, "incentive5")))
					.rentExpense(parseLong(getCellValue(row, colIndexMap, "rentExpense")))
					.operatingExpense(parseLong(getCellValue(row, colIndexMap, "operatingExpense")))
					.vehicleExpense(parseLong(getCellValue(row, colIndexMap, "vehicleExpense")))
					.employeeBenefitsExpense(
							parseLong(getCellValue(row, colIndexMap, "employeeBenefitsExpense")))
					.depreciationExpense(parseLong(getCellValue(row, colIndexMap, "depreciationExpense")))
					.etc(parseLong(getCellValue(row, colIndexMap, "etc")))
					.franchiseManagementStaffCms(
							parseLong(getCellValue(row, colIndexMap, "franchiseManagementStaffCms")))
					.supervisorCms(parseLong(getCellValue(row, colIndexMap, "supervisorCms")))
					.anosOperatingCostCms(parseLong(getCellValue(row, colIndexMap, "anosOperatingCostCms")))
					.adList(new ArrayList<>())
					.build();

			reqMap.put(key, req);
		}

		return reqMap;
	}

	private void parseAdSheet(Sheet sheet,
			Map<String, InsertNewStatisticsReq> reqMap,
			List<UploadFailItem> failList) {
		Map<String, Integer> colIndexMap = resolveColumnIndices(sheet, AD_HEADER_MAP);

		if (colIndexMap.isEmpty()) {
			return;
		}

		for (int rowIdx = 1; rowIdx <= sheet.getLastRowNum(); rowIdx++) {
			Row row = sheet.getRow(rowIdx);
			if (isRowEmpty(row)) {
				continue;
			}

			String franchiseName = getCellValue(row, colIndexMap, "franchiseName");
			String baseAt = getCellValue(row, colIndexMap, "baseAt");
			String channelName = getCellValue(row, colIndexMap, "channelName");
			String platformName = getCellValue(row, colIndexMap, "platformName");
			String priceStr = getCellValue(row, colIndexMap, "price");

			if (isBlank(franchiseName) || isBlank(baseAt)
					|| isBlank(channelName) || isBlank(platformName)) {
				continue;
			}

			String key = franchiseName + "|" + baseAt;
			InsertNewStatisticsReq req = reqMap.get(key);

			if (req == null) {
				// 비용 시트에 없는 경우: DB에 기존 데이터가 있으면 광고비만 덮어쓰기
				Long franchiseId = newStatisticsMapper
						.selectFranchiseIdByCenterName(franchiseName);
				if (franchiseId == null) {
					failList.add(UploadFailItem.builder()
							.franchiseName(franchiseName)
							.baseAt(baseAt)
							.reason("존재하지 않는 가맹점명입니다.")
							.build());
					continue;
				}

				LocalDate dbBaseAt = parseBaseAt(baseAt);
				Long existingId = newStatisticsMapper
						.selectIdByFranchiseIdAndBaseAt(franchiseId, dbBaseAt);
				if (existingId == null) {
					failList.add(UploadFailItem.builder()
							.franchiseName(franchiseName)
							.baseAt(baseAt)
							.reason("비용 시트에 해당 가맹점/연월 정보가 없고 DB에도 존재하지 않습니다.")
							.build());
					continue;
				}

				// 기존 비용 데이터를 유지하면서 광고비만 교체
				NewStatisticsItemData existing =
						newStatisticsMapper.selectStatDetail(existingId);
				req = InsertNewStatisticsReq.builder()
						.franchiseId(franchiseId)
						.baseAt(baseAt)
						.labor1(existing.getLabor1())
						.labor2(existing.getLabor2())
						.labor3(existing.getLabor3())
						.labor4(existing.getLabor4())
						.labor5(existing.getLabor5())
						.incentive1(existing.getIncentive1())
						.incentive2(existing.getIncentive2())
						.incentive3(existing.getIncentive3())
						.incentive4(existing.getIncentive4())
						.incentive5(existing.getIncentive5())
						.rentExpense(existing.getRentExpense())
						.operatingExpense(existing.getOperatingExpense())
						.vehicleExpense(existing.getVehicleExpense())
						.employeeBenefitsExpense(existing.getEmployeeBenefitsExpense())
						.depreciationExpense(existing.getDepreciationExpense())
						.etc(existing.getEtc())
						.franchiseManagementStaffCms(existing.getFranchiseManagementStaffCms())
						.supervisorCms(existing.getSupervisorCms())
						.anosOperatingCostCms(existing.getAnosOperatingCostCms())
						.adList(new ArrayList<>())
						.build();
				reqMap.put(key, req);
			}

			// 채널명 → channelId
			Long channelId = newStatisticsMapper.selectChannelIdByName(channelName);
			if (channelId == null) {
				failList.add(UploadFailItem.builder()
						.franchiseName(franchiseName)
						.baseAt(baseAt)
						.reason("존재하지 않는 채널명입니다: " + channelName)
						.build());
				continue;
			}

			// 플랫폼명 → platformId
			Long platformId = newStatisticsMapper
					.selectPlatformIdByChannelAndName(channelId, platformName);
			if (platformId == null) {
				failList.add(UploadFailItem.builder()
						.franchiseName(franchiseName)
						.baseAt(baseAt)
						.reason("존재하지 않는 플랫폼명입니다: " + platformName)
						.build());
				continue;
			}

			Long price = parseLong(priceStr);
			if (price == null) {
				continue;
			}

			// 동일 채널의 기존 adItem을 찾거나 새로 생성
			InsertNewStatisticsReq finalReq = req;
			InsertNewStatisticsAdItem adItem = req.getAdList().stream()
					.filter(a -> channelId.equals(a.getNewStatisticsChannelId()))
					.findFirst()
					.orElseGet(() -> {
						InsertNewStatisticsAdItem newAd = InsertNewStatisticsAdItem.builder()
								.newStatisticsChannelId(channelId)
								.subList(new ArrayList<>())
								.build();
						finalReq.getAdList().add(newAd);
						return newAd;
					});

			adItem.getSubList().add(InsertNewStatisticsAdSubItem.builder()
					.newStatisticsPlatformId(platformId)
					.price(price)
					.build());
		}
	}

	// ===== 엑셀 파싱 헬퍼 =====

	private Map<String, Integer> resolveColumnIndices(
			Sheet sheet, Map<String, String> headerMap) {
		Map<String, Integer> colIndexMap = new HashMap<>();
		Row headerRow = sheet.getRow(0);
		if (headerRow == null) {
			return colIndexMap;
		}

		for (int colIdx = 0; colIdx <= headerRow.getLastCellNum(); colIdx++) {
			String headerText = CELL_FORMATTER.formatCellValue(
					headerRow.getCell(colIdx)).trim();
			if (headerMap.containsKey(headerText)) {
				colIndexMap.put(headerMap.get(headerText), colIdx);
			}
		}

		return colIndexMap;
	}

	private String getCellValue(Row row, Map<String, Integer> colIndexMap,
			String fieldKey) {
		Integer colIdx = colIndexMap.get(fieldKey);
		if (colIdx == null) {
			return null;
		}
		return CELL_FORMATTER.formatCellValue(row.getCell(colIdx)).trim();
	}

	private boolean isRowEmpty(Row row) {
		if (row == null) {
			return true;
		}
		for (int colIdx = 0; colIdx <= row.getLastCellNum(); colIdx++) {
			String value = CELL_FORMATTER.formatCellValue(
					row.getCell(colIdx)).trim();
			if (!value.isEmpty()) {
				return false;
			}
		}
		return true;
	}

	private boolean isBlank(String value) {
		return value == null || value.isEmpty();
	}

	private Long parseLong(String value) {
		if (isBlank(value)) {
			return null;
		}
		try {
			return Long.parseLong(value.replaceAll(",", ""));
		} catch (NumberFormatException e) {
			return null;
		}
	}

	// ===== 엑셀 다운로드 =====

	private static final String[] COST_HEADERS = {
			"가맹점명", "연월",
			"인건비1", "인건비2", "인건비3", "인건비4", "인건비5",
			"인센티브1", "인센티브2", "인센티브3", "인센티브4", "인센티브5",
			"임차료", "운영비", "차량비", "복리후생", "감가상각", "기타"
	};

	private static final String[] AD_HEADERS = {
			"가맹점명", "연월", "채널명", "플랫폼명", "금액"
	};

	@Transactional(readOnly = true)
	public byte[] downloadStatisticsExcel(String startAt, String endAt,
			Long franchiseId)
			throws IOException {
		log.info("신규 통계 엑셀 다운로드 - startAt: {}, endAt: {}, franchiseId: {}",
				startAt, endAt, franchiseId);

		List<DownloadNewStatisticsCostRow> costRows =
				newStatisticsMapper.selectCostRowsForDownload(startAt, endAt, franchiseId);
		List<DownloadNewStatisticsAdRow> adRows =
				newStatisticsMapper.selectAdRowsForDownload(startAt, endAt, franchiseId);

		ExcelUtils.MultiSheetExcelBuilder builder =
				new ExcelUtils.MultiSheetExcelBuilder();

		// 시트1: 비용
		builder.addSheet("비용")
				.createHeaders("비용", COST_HEADERS);
		int costRowIdx = 1;
		for (DownloadNewStatisticsCostRow row : costRows) {
			builder.addDataRow("비용", costRowIdx++, new Object[]{
					row.getFranchiseName(), row.getBaseAt(),
					row.getLabor1(), row.getLabor2(), row.getLabor3(),
					row.getLabor4(), row.getLabor5(),
					row.getIncentive1(), row.getIncentive2(), row.getIncentive3(),
					row.getIncentive4(), row.getIncentive5(),
					row.getRentExpense(), row.getOperatingExpense(),
					row.getVehicleExpense(), row.getEmployeeBenefitsExpense(),
					row.getDepreciationExpense(), row.getEtc(), row.getFranchiseManagementStaffCms(),
					row.getSupervisorCms(), row.getAnosOperatingCostCms()
			});
		}

		// 시트2: 광고비
		builder.addSheet("광고비")
				.createHeaders("광고비", AD_HEADERS);
		int adRowIdx = 1;
		for (DownloadNewStatisticsAdRow row : adRows) {
			builder.addDataRow("광고비", adRowIdx++, new Object[]{
					row.getFranchiseName(), row.getBaseAt(),
					row.getChannelName(), row.getPlatformName(),
					row.getPrice()
			});
		}

		return builder.autoSizeAllColumns().build();
	}

	public byte[] downloadStatisticsTemplate() throws IOException {
		ClassPathResource resource = new ClassPathResource(
				"sample/통계정보입력템플릿.xlsx");
		try (InputStream is = resource.getInputStream();
				ByteArrayOutputStream os = new ByteArrayOutputStream()) {
			is.transferTo(os);
			return os.toByteArray();
		}
	}

	// ===== 차트 메서드 =====

	@Transactional(readOnly = true)
	public List<MonthlyCostTrendItem> getCostTrendChart(
			GetNewStatisticsChartReq req) {
		log.info("월별 비용 추이 차트 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		return newStatisticsMapper.selectMonthlyCostTrend(req);
	}

	@Transactional(readOnly = true)
	public CenterCompareRes getCenterCompareChart(GetCenterCompareReq req) {
		log.info("센터별 비용 비교 차트 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		int total = newStatisticsMapper.countCenterCompare(req);
		List<CenterCompareItem> list =
				newStatisticsMapper.selectCenterCompare(req);

		return CenterCompareRes.builder()
				.list(list)
				.total(total)
				.build();
	}

	@Transactional(readOnly = true)
	public List<CenterDetailItem> getCenterDetailChart(
			GetCenterDetailReq req) {
		log.info("센터별 비용 상세 차트 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		return newStatisticsMapper.selectCenterDetail(req);
	}

	@Transactional(readOnly = true)
	public List<AdPlatformTotalItem> getAdPlatformTotalChart(
			GetNewStatisticsChartReq req) {
		log.info("플랫폼별 광고비 총액 차트 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		return newStatisticsMapper.selectAdPlatformTotal(req);
	}

	@Transactional(readOnly = true)
	public List<AdMonthlyTrendItem> getAdMonthlyTrendChart(
			GetNewStatisticsChartReq req) {
		log.info("월별 광고비 추이 차트 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		return newStatisticsMapper.selectAdMonthlyTrend(req);
	}

	// ===== Tab4: 본사 수익 분석 =====

	@Transactional(readOnly = true)
	public List<HqRevenueChartItem> getHqRevenueChart(
			GetNewStatisticsChartReq req) {
		log.info("본사 수익 차트 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		return newStatisticsMapper.selectHqRevenueChart(req);
	}

	@Transactional(readOnly = true)
	public HqProfitResponse getHqProfitList(GetNewStatisticsChartReq req) {
		log.info("본사 영업이익 목록 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		List<HqProfitItem> list =
				newStatisticsMapper.selectHqProfitList(req);

		return HqProfitResponse.builder()
				.list(list)
				.totalCount(list.size())
				.build();
	}

	@Transactional(readOnly = true)
	public HqMonitoringResponse getHqMonitoringList(
			GetNewStatisticsChartReq req) {
		log.info("본사 납품 모니터링 조회 - startAt: {}, endAt: {}",
				req.getStartAt(), req.getEndAt());

		List<HqMonitoringItem> list =
				newStatisticsMapper.selectHqMonitoringList(req);

		return HqMonitoringResponse.builder()
				.list(list)
				.totalCount(list.size())
				.build();
	}

	// ===== Tab5: 점포별 평균 매출/순이익 비교 =====

	@Transactional(readOnly = true)
	public List<FranchiseAvgChartItem> getFranchiseAvgSalesChart(
			GetFranchiseAvgChartReq req) {
		log.info("점포별 평균 매출 차트 조회 - startDate: {}, endDate: {}",
				req.getStartDate(), req.getEndDate());

		return newStatisticsMapper.selectFranchiseAvgSales(req);
	}

	@Transactional(readOnly = true)
	public List<FranchiseAvgChartItem> getFranchiseAvgNetProfitChart(
			GetFranchiseAvgChartReq req) {
		log.info("점포별 평균 순이익 차트 조회 - startDat: {}, endDate: {}",
				req.getStartDate(), req.getEndDate());

		return newStatisticsMapper.selectFranchiseAvgNetProfit(req);
	}

	// ===== Tab6: 손익분석 =====

	@Transactional(readOnly = true)
	public List<ProfitAnalysisItem> getProfitAnalysis(
			GetProfitAnalysisReq req) {
		log.info("손익분석 차트 조회 - division: {}, periodType: {}, "
						+ "startAt: {}, endAt: {}",
				req.getDivision(), req.getPeriodType(),
				req.getStartAt(), req.getEndAt());

		List<ProfitAnalysisRawItem> rawList =
				newStatisticsMapper.selectProfitAnalysis(req);

		return rawList.stream()
				.map(raw -> computeProfitItem(raw, req.getDivision()))
				.toList();
	}

	private ProfitAnalysisItem computeProfitItem(
			ProfitAnalysisRawItem raw, String division) {
		long totalSales;
		long totalCost;
		long grossProfit;
		long sgaExpense;

		switch (division) {
			case "a":
				// 본부(A): 총매출액 = 납품가 + 로열티 + CMS
				//          총비용 = H가(hq_price) + 본부판관비
				//          매출총이익 = 총매출액 - H가
				//          판관비 = franchise_code='H' cost data sum
				totalSales = raw.getADeliveryPrice() + raw.getARoyalty()
						+ raw.getACms();
				totalCost = raw.getAHCost() + raw.getACost();
				grossProfit = totalSales - raw.getAHCost();
				sgaExpense = raw.getACost();
				break;
			case "b":
				// 직영(B): 총매출액 = HH 매출
				//          총비용 = HH H가(purchase_unit_price) + HH 판관비
				//          매출총이익 = 총매출액 - HH H가
				//          판관비 = franchise_code='HH' cost data sum
				totalSales = raw.getBSales();
				totalCost = raw.getBHCost() + raw.getBCost();
				grossProfit = raw.getBSales() - raw.getBHCost();
				sgaExpense = raw.getBCost();
				break;
			case "c":
				// 본사(C) = A + B 합산
				long aSales = raw.getADeliveryPrice()
						+ raw.getARoyalty()
						+ raw.getACms();
				long bSales = raw.getBSales();
				totalSales = aSales + bSales;
				long aCostTotal = raw.getAHCost() + raw.getACost();
				long bCostTotal = raw.getBHCost() + raw.getBCost();
				totalCost = aCostTotal + bCostTotal;
				grossProfit = totalSales
						- (raw.getAHCost() + raw.getBHCost());
				sgaExpense = raw.getACost() + raw.getBCost();
				break;
			default:
				throw new InvalidFormException(
						"올바른 구분값이 아닙니다: " + division);
		}

		long netProfit = totalSales - totalCost;
		BigDecimal profitRate = totalSales > 0
				? BigDecimal.valueOf(netProfit)
					.multiply(BigDecimal.valueOf(100))
					.divide(BigDecimal.valueOf(totalSales), 1,
							RoundingMode.HALF_UP)
				: BigDecimal.ZERO;

		return ProfitAnalysisItem.builder()
				.period(raw.getPeriod())
				.totalSales(totalSales)
				.totalCost(totalCost)
				.netProfit(netProfit)
				.profitRate(profitRate)
				.grossProfit(grossProfit)
				.sgaExpense(sgaExpense)
				.build();
	}

}