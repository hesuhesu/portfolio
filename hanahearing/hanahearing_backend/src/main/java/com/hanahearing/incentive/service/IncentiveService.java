package com.hanahearing.incentive.service;


import com.hanahearing.domain.HqProcessHistory;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryReq;
import com.hanahearing.hqprocesshistory.dto.SearchHqProcessHistoryRes;
import com.hanahearing.hqprocesshistory.mapper.HqProcessHistoryMapper;
import com.hanahearing.incentive.dto.IncentiveListData;
import com.hanahearing.incentive.dto.IncentiveReq;
import com.hanahearing.incentive.dto.IncentiveRes;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.incentive.mapper.IncentiveMapper;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class IncentiveService {

	private final IncentiveMapper incentiveMapper;

	private static final Map<String, String> INCENTIVE_LIST_SORT = Map.ofEntries(
			Map.entry("centerName", ListSortUtils.text("f.center_name")),
			Map.entry("ordersAt", "o.orders_at"),
			Map.entry("platformName", ListSortUtils.text("pl.platform_name")),
			Map.entry("productName", ListSortUtils.text("p.product_name")),
			Map.entry("newFranchisePrice", "p.new_franchise_price"),
			Map.entry("purchaseUnitPrice", "oi.purchase_unit_price"),
			Map.entry("quantity", "oi.quantity"),
			Map.entry("incentiveAmount", "((COALESCE(p.new_franchise_price, 0) - oi.purchase_unit_price) * oi.quantity)"));

	public IncentiveRes getIncentiveList(IncentiveReq req) {

		req.setOrderBy(ListSortUtils.resolveOrderBy(
				req.getSortBy(),
				req.getSortDir(),
				INCENTIVE_LIST_SORT,
				"o.orders_at DESC, o.orders_id DESC"));

		List<IncentiveListData> list = incentiveMapper.getIncentiveList(req);

		int totalCount = incentiveMapper.getIncentiveListCount(req);

		IncentiveRes result = new IncentiveRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return  result;
	}

	public Long getIncentiveTotal(IncentiveReq req) {


		return  incentiveMapper.getIncentiveTotal(req);
	}


}
