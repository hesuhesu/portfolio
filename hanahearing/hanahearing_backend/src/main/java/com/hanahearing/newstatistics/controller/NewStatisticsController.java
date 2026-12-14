package com.hanahearing.newstatistics.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.common.utils.ExcelUtils;
import com.hanahearing.newstatistics.dto.model.NewStatisticsItemData;
import com.hanahearing.newstatistics.dto.request.GetCenterCompareReq;
import com.hanahearing.newstatistics.dto.request.GetCenterDetailReq;
import com.hanahearing.newstatistics.dto.request.GetFranchiseAvgChartReq;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsChartReq;
import com.hanahearing.newstatistics.dto.request.GetNewStatisticsReq;
import com.hanahearing.newstatistics.dto.request.GetProfitAnalysisReq;
import com.hanahearing.newstatistics.dto.request.InsertNewStatisticsReq;
import com.hanahearing.newstatistics.dto.request.UpdateNewStatisticsReq;
import com.hanahearing.newstatistics.dto.response.AdMonthlyTrendItem;
import com.hanahearing.newstatistics.dto.response.AdPlatformTotalItem;
import com.hanahearing.newstatistics.dto.response.CenterCompareRes;
import com.hanahearing.newstatistics.dto.response.CenterDetailItem;
import com.hanahearing.newstatistics.dto.response.FranchiseAvgChartItem;
import com.hanahearing.newstatistics.dto.response.GetNewStatisticsRes;
import com.hanahearing.newstatistics.dto.response.HqMonitoringResponse;
import com.hanahearing.newstatistics.dto.response.HqProfitResponse;
import com.hanahearing.newstatistics.dto.response.HqRevenueChartItem;
import com.hanahearing.newstatistics.dto.response.MonthlyCostTrendItem;
import com.hanahearing.newstatistics.dto.response.NewStatisticsSummaryResponse;
import com.hanahearing.newstatistics.dto.response.ProfitAnalysisItem;
import com.hanahearing.newstatistics.dto.response.UploadNewStatisticsRes;
import com.hanahearing.newstatistics.service.NewStatisticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/newStatistics")
@Tag(name = "신규 통계 컨트롤러", description = "직영점만 통계 정보를 관리하며, 전용 권한이 있는 계정만 접근할 수 있음")
public class NewStatisticsController {

	private final NewStatisticsService newStatisticsService;

	@PostMapping
	@Operation(summary = "신규 통계 정보 입력")
	public ResponseEntity insertStat(
			@Valid @RequestBody InsertNewStatisticsReq insertNewStatisticsReq) {
		newStatisticsService.insertStat(insertNewStatisticsReq);

		return DefaultRes.build();
	}

	@PostMapping(value = "/excel", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "신규 통계 엑셀 업로드",
			description = "비용/광고비 시트를 파싱하여 일괄 등록. "
					+ "성공 및 실패 목록을 반환.")
	public ResponseEntity<UploadNewStatisticsRes> uploadExcel(
			@RequestParam("file") MultipartFile file) {
		return DefaultRes.build(newStatisticsService.uploadExcel(file));
	}

	@GetMapping(value = "/excel/download",
			produces = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
	@Operation(summary = "신규 통계 엑셀 다운로드",
			description = "연월 기간을 파라미터로 받아 해당 범위의 통계 입력 정보를 엑셀로 다운로드.")
	public ResponseEntity<byte[]> downloadStatisticsExcel(
			@RequestParam String startAt,
			@RequestParam String endAt,
			@RequestParam(defaultValue = "-1") Long franchiseId) {
		try {
			byte[] excel = newStatisticsService
					.downloadStatisticsExcel(startAt, endAt, franchiseId);
			String filename = ExcelUtils.generateExcelFileName("신규통계정보");
			return ExcelUtils.createExcelResponse(excel, filename);
		} catch (Exception e) {
			log.error("Failed to download statistics Excel", e);
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping(value = "/excel/template",
			produces = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
	@Operation(summary = "신규 통계 엑셀 템플릿 다운로드",
			description = "통계 정보 입력용 빈 엑셀 양식을 다운로드.")
	public ResponseEntity<byte[]> downloadStatisticsTemplate() {
		try {
			byte[] excel = newStatisticsService.downloadStatisticsTemplate();
			return ExcelUtils.createExcelResponse(excel, "통계정보입력템플릿.xlsx");
		} catch (Exception e) {
			log.error("Failed to download statistics template", e);
			return new ResponseEntity<>(HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}

	@GetMapping
	@Operation(summary = "신규 통계 정보 목록 검색")
	public ResponseEntity<GetNewStatisticsRes> getStat(
			@Valid GetNewStatisticsReq getNewStatisticsReq) {
		return DefaultRes.build(newStatisticsService.getStat(getNewStatisticsReq));
	}

	@GetMapping("/{newStatisticsId}")
	@Operation(summary = "신규 통계 상세 조회")
	public ResponseEntity<NewStatisticsItemData> getStatDetail(
			@PathVariable Long newStatisticsId) {
		return DefaultRes.build(
				newStatisticsService.getStatDetail(newStatisticsId));
	}

	@GetMapping("/{newStatisticsId}/summary")
	@Operation(summary = "신규 통계 비용 요약 조회",
			description = "인건비/인센티브 합계, 경비 항목, 채널별 광고비 요약을 반환")
	public ResponseEntity<NewStatisticsSummaryResponse> getStatSummary(
			@PathVariable Long newStatisticsId) {
		return DefaultRes.build(
				newStatisticsService.getStatSummary(newStatisticsId));
	}

	@PostMapping("/{newStatisticsId}")
	@Operation(summary = "신규 통계 정보 수정")
	public ResponseEntity updateStat(
			@PathVariable Long newStatisticsId,
			@Valid @RequestBody UpdateNewStatisticsReq updateNewStatisticsReq) {
		newStatisticsService.updateStat(newStatisticsId, updateNewStatisticsReq);
		return DefaultRes.build();
	}

	@DeleteMapping("/{newStatisticsId}")
	@Operation(summary = "신규 통계 삭제")
	public ResponseEntity deleteStat(@PathVariable Long newStatisticsId) {
		newStatisticsService.deleteStat(newStatisticsId);
		return DefaultRes.build();
	}

	// ===== Tab2: 직영 비용구조분석 =====

	@GetMapping("/chart/cost-trend")
	@Operation(summary = "월별 비용 항목별 추이 차트",
			description = "직영점 전체의 월별 비용 항목별 금액 및 매출 대비 비율을 반환")
	public ResponseEntity<List<MonthlyCostTrendItem>> getCostTrendChart(
			@ParameterObject @Valid GetNewStatisticsChartReq req) {
		return DefaultRes.build(newStatisticsService.getCostTrendChart(req));
	}

	@GetMapping("/chart/center-compare")
	@Operation(summary = "센터별 비용 구조 비교 차트",
			description = "직영점별 평균 원가율과 광고비율을 반환")
	public ResponseEntity<CenterCompareRes> getCenterCompareChart(
			@ParameterObject @Valid GetCenterCompareReq req) {
		return DefaultRes.build(
				newStatisticsService.getCenterCompareChart(req));
	}

	@GetMapping("/chart/center-detail")
	@Operation(summary = "센터별 비용 구조 상세 차트",
			description = "직영점별 비용 구조를 6개 범주 비율로 반환")
	public ResponseEntity<List<CenterDetailItem>> getCenterDetailChart(
			@ParameterObject @Valid GetCenterDetailReq req) {
		return DefaultRes.build(
				newStatisticsService.getCenterDetailChart(req));
	}

	// ===== Tab3: 직영광고분석 =====

	@GetMapping("/chart/ad-platform-total")
	@Operation(summary = "플랫폼별 광고비 총액 차트",
			description = "직영점 전체의 플랫폼별 광고비 총액을 반환")
	public ResponseEntity<List<AdPlatformTotalItem>> getAdPlatformTotalChart(
			@ParameterObject @Valid GetNewStatisticsChartReq req) {
		return DefaultRes.build(
				newStatisticsService.getAdPlatformTotalChart(req));
	}

	@GetMapping("/chart/ad-monthly-trend")
	@Operation(summary = "월별 광고비 추이 차트",
			description = "직영점 전체의 월별 광고비 추이를 반환")
	public ResponseEntity<List<AdMonthlyTrendItem>> getAdMonthlyTrendChart(
			@ParameterObject @Valid GetNewStatisticsChartReq req) {
		return DefaultRes.build(
				newStatisticsService.getAdMonthlyTrendChart(req));
	}

	// ===== Tab4: 본사 수익 분석 =====

	@GetMapping("/chart/hq-revenue")
	@Operation(summary = "가맹점별 본사 수익 차트",
			description = "HH 직영점별 물류마진, 로열티, 영업이익, 매출을 반환")
	public ResponseEntity<List<HqRevenueChartItem>> getHqRevenueChart(
			@ParameterObject @Valid GetNewStatisticsChartReq req) {
		return DefaultRes.build(
				newStatisticsService.getHqRevenueChart(req));
	}

	@GetMapping("/hq-profit")
	@Operation(summary = "가맹점별 본사 영업이익 목록",
			description = "HH 직영점별 본사 물류 납품액, 매입액, 마진율, 로열티, 영업이익을 반환")
	public ResponseEntity<HqProfitResponse> getHqProfitList(
			@ParameterObject @Valid GetNewStatisticsChartReq req) {
		return DefaultRes.build(
				newStatisticsService.getHqProfitList(req));
	}

	@GetMapping("/hq-monitoring")
	@Operation(summary = "가맹점별 본사 납품 모니터링",
			description = "HH 직영점별 매입률, ASP, 납품비율, 상태를 반환")
	public ResponseEntity<HqMonitoringResponse> getHqMonitoringList(
			@ParameterObject @Valid GetNewStatisticsChartReq req) {
		return DefaultRes.build(
				newStatisticsService.getHqMonitoringList(req));
	}

	// ===== Tab5: 점포별 평균 매출/순이익 비교 =====

	@GetMapping("/chart/franchise-avg-sales")
	@Operation(summary = "점포별 평균 매출 비교 차트",
			description = "HH 직영점별 기간 내 평균 매출(원 단위)을 반환")
	public ResponseEntity<List<FranchiseAvgChartItem>> getFranchiseAvgSalesChart(
			@ParameterObject @Valid GetFranchiseAvgChartReq req) {
		return DefaultRes.build(
				newStatisticsService.getFranchiseAvgSalesChart(req));
	}

	@GetMapping("/chart/franchise-avg-net-profit")
	@Operation(summary = "점포별 평균 순이익 비교 차트",
			description = "HH 직영점별 기간 내 평균 순이익(원 단위)을 반환")
	public ResponseEntity<List<FranchiseAvgChartItem>> getFranchiseAvgNetProfitChart(
			@ParameterObject @Valid GetFranchiseAvgChartReq req) {
		return DefaultRes.build(
				newStatisticsService.getFranchiseAvgNetProfitChart(req));
	}

	// ===== Tab6: 손익분석 =====

	@GetMapping("/chart/profit-analysis")
	@Operation(summary = "손익분석 차트",
			description = "구분(본부/직영사업부/본사)별, "
					+ "기간타입(월간/주간)별 손익분석 데이터를 반환")
	public ResponseEntity<List<ProfitAnalysisItem>> getProfitAnalysisChart(
			@ParameterObject @Valid GetProfitAnalysisReq req) {
		return DefaultRes.build(
				newStatisticsService.getProfitAnalysis(req));
	}

}
