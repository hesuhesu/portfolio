package com.hanahearing.statistics.service;

import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.statistics.dto.model.CustomerRegisterStatItemData;
import com.hanahearing.statistics.dto.model.CustomerTaskDailyItemData;
import com.hanahearing.statistics.dto.model.CustomerTaskFranchiseItemData;
import com.hanahearing.statistics.dto.model.MarginItemData;
import com.hanahearing.statistics.dto.model.ProfitItemData;
import com.hanahearing.statistics.dto.model.TurnoverDetailItemData;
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
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.statistics.mapper.StatisticsMapper;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class StatisticsService {

	private final StatisticsMapper statisticsMapper;

	private static final Map<String, String> TURNOVER_LIST_SORT = Map.ofEntries(
			Map.entry("month", "t.month"),
			Map.entry("saleAmount", "t.total_sale"),
			Map.entry("purchaseAmount", "t.total_purchase"),
			Map.entry("profitAmount", "(t.total_sale - t.total_purchase)"),
			Map.entry("centerName", ListSortUtils.text("f.center_name")));

	private static final Map<String, String> TURNOVER_DETAIL_LIST_SORT = Map.ofEntries(
			Map.entry("occurredAt", "COALESCE(h.modified_occurred_at, h.occurred_at)"),
			Map.entry("type", "h.type"),
			Map.entry("totalAmount", "h.total_amount"),
			Map.entry("paymentType", ListSortUtils.text("h.payment_type")),
			Map.entry("details", ListSortUtils.text("h.details")));

	public GetTurnoverRes getTurnover(GetTurnoverReq req, User user) {
		req.setRole(user.getRole());
		GetTurnoverRes result = statisticsMapper.getTurnover(req);

		if (result != null) {
			req.setOrderBy(ListSortUtils.resolveOrderBy(
					req.getSortBy(),
					req.getSortDir(),
					TURNOVER_LIST_SORT,
					"t.month DESC, " + ListSortUtils.textOrderBy("f.center_name", true)));
			List<TurnoverItemData> dataList = statisticsMapper.getTurnoverItem(req);

			result.setDataList(dataList);
		}

		return result;
	}

	public List<TurnoverItemData> getTurnoverChart(GetTurnoverReq req) {
		req.setChartFlag(true);

		return statisticsMapper.getTurnoverItem(req);
	}

	public GetTurnoverDetailRes getTurnoverDetail(GetTurnoverDetailReq req, User user) {
		if(user.getRole().equals("3")) {
			req.setType(2L);
		}

		GetTurnoverDetailRes result = statisticsMapper.getTurnoverDetail(req);

		if (result != null) {
			applyTurnoverDetailListSort(req);
			List<TurnoverDetailItemData> dataList = statisticsMapper.getTurnoverDetailItem(req);

			result.setDataList(dataList);
		}

		return result;
	}

	public GetTurnoverDetailDualRes getTurnoverDetailDual(GetTurnoverDetailDualReq req, User user) {
		if(user.getRole().equals("3")) {
			log.warn("getTurnoverDetailDual 에러 : 직원용 계정은 요청 불가능 - userId : {}", user.getUserId());
			throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION, "직원용계정은 해당 요청이 불가능합니다.");
		}
		// 매입
		GetTurnoverDetailReq reqPurchase = new GetTurnoverDetailReq(req.getPageNoPurchase(),
				req.getFranchiseId(), req.getStartAt(), req.getEndAt(), 1L, req.getHearingAidInclude(), req.getHearingAidExclude(), req.getRepair());
		reqPurchase.setSortBy(req.getSortBy());
		reqPurchase.setSortDir(req.getSortDir());

		GetTurnoverDetailRes resultPurchase = getTurnoverDetail(reqPurchase, user);

		// 매출
		GetTurnoverDetailReq reqSale = new GetTurnoverDetailReq(req.getPageNoSale(),
				req.getFranchiseId(), req.getStartAt(), req.getEndAt(), 2L, req.getHearingAidInclude(), req.getHearingAidExclude(), req.getRepair());
		reqSale.setSortBy(req.getSortBy());
		reqSale.setSortDir(req.getSortDir());

		GetTurnoverDetailRes resultSale = getTurnoverDetail(reqSale, user);

		return GetTurnoverDetailDualRes.builder()
				.dataPurchaseList(resultPurchase == null
						? null
						: resultPurchase.getDataList())
				.totalPurchase(resultPurchase == null
						? null
						: resultPurchase.getTotal())
				.totalPurchaseAmount(resultPurchase == null
						? null
						: resultPurchase.getTotalPurchaseAmount())
				.dataSaleList(resultSale.getDataList())
				.totalSale(resultSale.getTotal())
				.totalSaleAmount(resultSale.getTotalSaleAmount())
				.build();
	}

	private static final Map<String, String> MARGIN_LIST_SORT = Map.of(
			"productName", ListSortUtils.text("product_name"),
			"originalPrice", "original_price",
			"saleCount", "sale_count",
			"saleAmount", "sale_amount",
			"marginAmount", "margin_amount",
			"marginRate", "margin_rate");

	private static final Map<String, String> PROFIT_LIST_SORT = Map.of(
			"franchiseName", ListSortUtils.text("franchise_name"),
			"saleAmount", "sale_amount",
			"purchaseAmount", "purchase_amount",
			"profitAmount", "profit_amount",
			"profitRate", "profit_rate");

	public GetMarginRes getMarginManufacturer(GetMarginManufacturerReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				MARGIN_LIST_SORT,
				ListSortUtils.textOrderBy("product_name", true)));
		GetMarginRes result = statisticsMapper.getMarginManufacturer(req);

		if (result != null) {
			List<MarginItemData> dataList = statisticsMapper.getMarginManufacturerItem(req);

			Long total = statisticsMapper.getMarginManufacturerCount(req);

			result.setDataList(dataList);
			result.setTotal(total);
		}

		return result;
	}

	public List<MarginItemData> getMarginManufacturerChart(GetMarginManufacturerReq req) {
		req.setChartFlag(true);

		return statisticsMapper.getMarginManufacturerItem(req);
	}

	public GetMarginRes getMarginFranchise(GetMarginFranchiseReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				MARGIN_LIST_SORT,
				ListSortUtils.textOrderBy("product_name", true)));
		GetMarginRes result = statisticsMapper.getMarginFranchise(req);

		if (result != null) {
			List<MarginItemData> dataList = statisticsMapper.getMarginFranchiseItem(req);

			Long total = statisticsMapper.getMarginFranchiseCount(req);

			result.setDataList(dataList);
			result.setTotal(total);
		}

		return result;
	}

	public List<MarginItemData> getMarginFranchiseChart(GetMarginFranchiseReq req) {
		req.setChartFlag(true);

		return statisticsMapper.getMarginFranchiseItem(req);
	}

	public GetProfitRes getProfit(GetProfitReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				PROFIT_LIST_SORT,
				ListSortUtils.textOrderBy("franchise_name", true)));
		GetProfitRes result = statisticsMapper.getProfit(req);

		if (result != null) {
			List<ProfitItemData> dataList = statisticsMapper.getProfitItem(req);

			result.setDataList(dataList);

			Long total = statisticsMapper.getProfitCount(req);
			result.setTotal(total != null ? total : 0L);
		}

		return result;
	}

	public List<ProfitItemData> getProfitChart(GetProfitReq req) {
		req.setChartFlag(true);

		return statisticsMapper.getProfitItem(req);
	}

	public GetCustomerRegisterStatRes getCustomerRegisterStat(GetCustomerRegisterStatReq req) {
		List<CustomerRegisterStatItemData> dataList = statisticsMapper.getCustomerRegisterStat(req);

		return GetCustomerRegisterStatRes.builder()
				.dataList(dataList)
				.build();
	}

	public GetCustomerTaskDailyRes getCustomerTaskDaily(GetCustomerTaskDailyReq req) {
		List<CustomerTaskDailyItemData> dataList = statisticsMapper.getCustomerTaskDaily(req);

		return GetCustomerTaskDailyRes.builder()
				.dataList(dataList.stream().filter(x -> (
						x.getReserveCount() != 0
								|| x.getSaleCount() != 0
								|| x.getRepairCount() != 0
								|| x.getExperienceCount() != 0
				)).toList())
				.build();
	}

	public GetCustomerTaskFranchiseRes getCustomerTaskFranchise(GetCustomerTaskFranchiseReq req) {
		List<CustomerTaskFranchiseItemData> dataList = statisticsMapper.getCustomerTaskFranchise(req);

		return GetCustomerTaskFranchiseRes.builder()
				.dataList(dataList.stream().filter(x -> (
						x.getReserveCount() != 0
								|| x.getSaleCount() != 0
								|| x.getRepairCount() != 0
								|| x.getExperienceCount() != 0
				)).toList())
				.build();
	}

	@Transactional(readOnly = true)
	public byte[] excelDownload(GetTurnoverDetailReq req, User user) throws java.io.IOException {
		req.setExcel(true);
		if(user.getRole().equals("3")) {
			req.setType(2L);
		}
		applyTurnoverDetailListSort(req);
		List<TurnoverDetailItemData> dataList = statisticsMapper.getTurnoverDetailItem(req);

		com.hanahearing.common.utils.ExcelUtils.ExcelBuilder builder =
				com.hanahearing.common.utils.ExcelUtils.createExcelBuilder("가맹점 매출입 현황");

		// 헤더 정의
		String[] headers = {
				"순번", "일자", "구분", "상세", "내용", "금액"
		};
		builder.createHeaders(headers);

		int rowNum = 1;
		for(TurnoverDetailItemData data : dataList) {
			Object[] rowData = {
					rowNum++,
					data.getOccurredAt(),
					data.getTypeName(),
					data.getDetails(),
					data.getContent(),
					data.getTotalAmount()
			};
			builder.addDataRow(rowData);
		}

		return builder.autoSizeColumns().build();
	}

	private void applyTurnoverDetailListSort(GetTurnoverDetailReq req) {
		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				TURNOVER_DETAIL_LIST_SORT,
				"COALESCE(h.modified_occurred_at, h.occurred_at) DESC, h.sales_purchase_history_id DESC"));
	}
}
