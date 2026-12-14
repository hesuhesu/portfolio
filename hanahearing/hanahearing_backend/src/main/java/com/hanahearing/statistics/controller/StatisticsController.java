package com.hanahearing.statistics.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.sale.dto.request.GetSaleListReq;
import com.hanahearing.statistics.dto.model.MarginItemData;
import com.hanahearing.statistics.dto.model.ProfitItemData;
import com.hanahearing.statistics.dto.model.TurnoverItemData;
import com.hanahearing.statistics.dto.request.GetCustomerRegisterStatReq;
import com.hanahearing.statistics.dto.request.GetCustomerTaskDailyReq;
import com.hanahearing.statistics.dto.request.GetCustomerTaskFranchiseReq;
import com.hanahearing.statistics.dto.request.GetMarginFranchiseReq;
import com.hanahearing.statistics.dto.request.GetMarginManufacturerReq;
import com.hanahearing.statistics.dto.request.GetProfitReq;
import com.hanahearing.statistics.dto.request.GetTurnoverDetailDualReq;
import com.hanahearing.statistics.dto.request.GetTurnoverDetailReq;
import com.hanahearing.statistics.dto.request.GetTurnoverReq;
import com.hanahearing.statistics.dto.response.GetCustomerRegisterStatRes;
import com.hanahearing.statistics.dto.response.GetCustomerTaskDailyRes;
import com.hanahearing.statistics.dto.response.GetCustomerTaskFranchiseRes;
import com.hanahearing.statistics.dto.response.GetMarginRes;
import com.hanahearing.statistics.dto.response.GetProfitRes;
import com.hanahearing.statistics.dto.response.GetTurnoverDetailDualRes;
import com.hanahearing.statistics.dto.response.GetTurnoverDetailRes;
import com.hanahearing.statistics.dto.response.GetTurnoverRes;
import com.hanahearing.statistics.service.StatisticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.checkerframework.checker.units.qual.A;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/stat")
@Tag(name = "통계 컨트롤러", description = "")
public class StatisticsController {

	private final StatisticsService statisticsService;

	@GetMapping("turnover")
	@Operation(summary = "매출입 통계 가맹점 별 매출입 현황 목록 조회", description = """
			월별 매출, 매입, 영업이익 목록
			   
			다음 메뉴에서 사용:
			1. 본부 계정 > 통계 메뉴 > 가맹점 매출입 현황 목록
			2. 가맹점 계정 > 매출입 현황 > 목록
			""")
	public ResponseEntity<GetTurnoverRes> getTurnover(@Valid GetTurnoverReq req,
													  @AuthenticationPrincipal User user) {
		return DefaultRes.build(statisticsService.getTurnover(req, user));
	}

	@GetMapping("turnover/chart")
	@Operation(summary = "매출입 통계 가맹점 별 매출입 현황 목록 차트 조회", description = """
			테이블 데이터 조회 API와 같은 파라미터 사용
						
			파라미터에 페이지네이션 관련 필드가 있지만, 페이지네이션 사용 안함
			""")
	public ResponseEntity<List<TurnoverItemData>> getTurnoverChart(@Valid GetTurnoverReq req) {
		return DefaultRes.build(statisticsService.getTurnoverChart(req));
	}

	@GetMapping("turnover/merged")
	@Operation(summary = "매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(통합보기)", description = """
			월별 상세 내역 조회(통합보기)
						
			매입, 매출을 기준으로 통합/분리보기 모드가 있음
						
			매출입 현황 목록 선택하여 redirect 되는 상세 페이지에서 사용
			검색 파라미터 중 기간 - 사용자가 현재 선택한 연월 내에서 일자(day) 범위만 선택할 수 있어야 함
			""")
	public ResponseEntity<GetTurnoverDetailRes> getTurnoverDetail(
			@Valid GetTurnoverDetailReq req,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(statisticsService.getTurnoverDetail(req, user));
	}

	@GetMapping("turnover/dual")
	@Operation(summary = "매출입 통계 가맹점 별 매출입 현황 월별 상세 내역 조회(분리보기)", description = """
			월별 상세 내역 조회(분리보기)
						
			매입, 매출을 기준으로 통합/분리보기 모드가 있음
						
			매출입 현황 목록 선택하여 redirect 되는 상세 페이지에서 사용
			검색 파라미터 중 기간 - 사용자가 현재 선택한 연월 내에서 일자(day) 범위만 선택할 수 있어야 함
			""")
	public ResponseEntity<GetTurnoverDetailDualRes> getTurnoverDetailDual(
			@Valid GetTurnoverDetailDualReq req,
			@AuthenticationPrincipal User user) {
		return DefaultRes.build(statisticsService.getTurnoverDetailDual(req, user));
	}

	@GetMapping("turnover/excel-download")
	@Operation(summary = "판매 목록 조회 엑셀 다운로드")
	@PreAuthorize("@authValidator.validateFranchisePrintAuthority(#user, #req.franchiseId, \"EXCEL\")")
	public ResponseEntity<byte[]> excelDownload(@ParameterObject GetTurnoverDetailReq req,
												@AuthenticationPrincipal User user) {
		try {
			byte[] excel = statisticsService.excelDownload(req, user);
			String fileName = com.hanahearing.common.utils.ExcelUtils.generateExcelFileName("가맹점 매출입 현황");
			return com.hanahearing.common.utils.ExcelUtils.createExcelResponse(excel, fileName);
		} catch (java.io.IOException e) {
			throw new RuntimeException("엑셀 생성 실패", e);
		}
	}

	@GetMapping("margin/manufacturer")
	@Operation(summary = "매출입 통계 상품 제조사 별 마진율 조회", description = """
			페이지 진입 시에는 어떤 컬럼에도 정렬이 적용되지 않은 상태
			   
			판매액을 기준으로 정렬된 상태에서 마진을 클릭하면 판매액 정렬은 해제되고 마진 기준으로만 정렬 진행(동시 정렬 X)
			   
			각 컬럼의 정렬 방식은 클릭할 때마다 순서대로 변경
			   
			첫 번째 클릭: 내림차순 정렬(큰 값 → 작은 값)
			두 번째 클릭: 오름차순 정렬(작은 값 → 큰 값)
			세 번째 클릭: 정렬 해제(초기 상태)
			""")
	public ResponseEntity<GetMarginRes> getMarginManufacturer(
			@Valid GetMarginManufacturerReq req) {
		return DefaultRes.build(statisticsService.getMarginManufacturer(req));
	}

	@GetMapping("margin/manufacturer/chart")
	@Operation(summary = "매출입 통계 상품 제조사 별 마진율 차트 조회", description = """
			테이블 데이터 조회 API와 같은 파라미터 사용
						
			파라미터에 페이지네이션 관련 필드가 있지만, 페이지네이션 사용 안함
			""")
	public ResponseEntity<List<MarginItemData>> getMarginManufacturerChart(
			@Valid GetMarginManufacturerReq req) {
		return DefaultRes.build(statisticsService.getMarginManufacturerChart(req));
	}

	@GetMapping("margin/franchise")
	@Operation(summary = "매출입 통계 상품 가맹점 별 마진율 조회", description = """
			페이지 진입 시에는 어떤 컬럼에도 정렬이 적용되지 않은 상태
			   
			판매액을 기준으로 정렬된 상태에서 마진을 클릭하면 판매액 정렬은 해제되고 마진 기준으로만 정렬 진행(동시 정렬 X)
			   
			각 컬럼의 정렬 방식은 클릭할 때마다 순서대로 변경
			   
			첫 번째 클릭: 내림차순 정렬(큰 값 → 작은 값)
			두 번째 클릭: 오름차순 정렬(작은 값 → 큰 값)
			세 번째 클릭: 정렬 해제(초기 상태)
			""")
	public ResponseEntity<GetMarginRes> getMarginFranchise(
			@Valid GetMarginFranchiseReq req) {
		return DefaultRes.build(statisticsService.getMarginFranchise(req));
	}

	@GetMapping("margin/franchise/chart")
	@Operation(summary = "매출입 통계 상품 가맹점 별 마진율 차트 조회", description = """
			테이블 데이터 조회 API와 같은 파라미터 사용
						
			파라미터에 페이지네이션 관련 필드가 있지만, 페이지네이션 사용 안함
			""")
	public ResponseEntity<List<MarginItemData>> getMarginFranchiseChart(
			@Valid GetMarginFranchiseReq req) {
		return DefaultRes.build(statisticsService.getMarginFranchiseChart(req));
	}

	@GetMapping("profit")
	@Operation(summary = "매출입 통계 가맹점 별 손익 조회", description = """
			가맹점 별 손익 본부-가맹점 및 가맹점-고객 두 탭에서 공통으로 사용
						
			두 탭 모두 동일한 데이터를 쓰고, 차트만 다르게 표시
						
			페이지 진입 시에는 어떤 컬럼에도 정렬 해제 상태
			   
			정렬 클릭할 때마다 순서대로 변경
			   
			첫 번째 클릭: 내림차순 정렬(큰 값 → 작은 값)
			두 번째 클릭: 오름차순 정렬(작은 값 → 큰 값)
			세 번째 클릭: 정렬 해제(초기 상태)
			""")
	public ResponseEntity<GetProfitRes> getProfit(@Valid GetProfitReq req) {
		return DefaultRes.build(statisticsService.getProfit(req));
	}

	@GetMapping("profit/chart")
	@Operation(summary = "매출입 통계 가맹점 별 손익 차트 조회", description = """
			테이블 데이터 조회 API와 같은 파라미터 사용
						
			파라미터에 페이지네이션 관련 필드가 있지만, 페이지네이션 사용 안함
			""")
	public ResponseEntity<List<ProfitItemData>> getProfitChart(@Valid GetProfitReq req) {
		return DefaultRes.build(statisticsService.getProfitChart(req));
	}

	@GetMapping("customer/register/chart")
	@Operation(summary = "고객 통계 등록 현황 차트 조회", description = "테이블 없이 차트만 표시됨")
	public ResponseEntity<GetCustomerRegisterStatRes> getCustomerRegisterStat(
			@Valid GetCustomerRegisterStatReq req) {
		return DefaultRes.build(statisticsService.getCustomerRegisterStat(req));
	}

	@GetMapping("customer/task/daily/chart")
	@Operation(summary = "고객 통계 업무 현황 일별 차트 조회", description = "테이블 없이 차트만 표시됨")
	public ResponseEntity<GetCustomerTaskDailyRes> getCustomerTaskDaily(
			@Valid GetCustomerTaskDailyReq req) {
		return DefaultRes.build(statisticsService.getCustomerTaskDaily(req));
	}

	@GetMapping("customer/task/franchise/chart")
	@Operation(summary = "고객 통계 업무 현황 가맹점별 차트 조회", description = "테이블 없이 차트만 표시됨")
	public ResponseEntity<GetCustomerTaskFranchiseRes> getCustomerTaskFranchise(
			@Valid GetCustomerTaskFranchiseReq req) {
		return DefaultRes.build(statisticsService.getCustomerTaskFranchise(req));
	}
}
