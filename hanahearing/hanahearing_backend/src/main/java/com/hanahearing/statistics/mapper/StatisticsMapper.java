package com.hanahearing.statistics.mapper;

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
import com.hanahearing.statistics.dto.request.GetTurnoverDetailReq;
import com.hanahearing.statistics.dto.request.GetTurnoverReq;
import com.hanahearing.statistics.dto.response.GetMarginRes;
import com.hanahearing.statistics.dto.response.GetProfitRes;
import com.hanahearing.statistics.dto.response.GetTurnoverDetailRes;
import com.hanahearing.statistics.dto.response.GetTurnoverRes;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface StatisticsMapper {

	GetTurnoverRes getTurnover(GetTurnoverReq req);

	List<TurnoverItemData> getTurnoverItem(GetTurnoverReq req);

	GetTurnoverDetailRes getTurnoverDetail(GetTurnoverDetailReq req);

	List<TurnoverDetailItemData> getTurnoverDetailItem(GetTurnoverDetailReq req);

	GetMarginRes getMarginManufacturer(GetMarginManufacturerReq req);

	List<MarginItemData> getMarginManufacturerItem(GetMarginManufacturerReq req);

	Long getMarginManufacturerCount(GetMarginManufacturerReq req);

	GetMarginRes getMarginFranchise(GetMarginFranchiseReq req);

	List<MarginItemData> getMarginFranchiseItem(GetMarginFranchiseReq req);

	Long getMarginFranchiseCount(GetMarginFranchiseReq req);

	GetProfitRes getProfit(GetProfitReq req);

	List<ProfitItemData> getProfitItem(GetProfitReq req);

	Long getProfitCount(GetProfitReq req);

	List<CustomerRegisterStatItemData> getCustomerRegisterStat(GetCustomerRegisterStatReq req);

	List<CustomerTaskDailyItemData> getCustomerTaskDaily(GetCustomerTaskDailyReq req);

	List<CustomerTaskFranchiseItemData> getCustomerTaskFranchise(GetCustomerTaskFranchiseReq req);
}
