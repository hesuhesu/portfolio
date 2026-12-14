package com.hanahearing.reserve.mapper;

import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.reserve.dto.model.ReserveCardData;
import com.hanahearing.reserve.dto.model.ReserveDetailData;
import com.hanahearing.reserve.dto.model.ReserveValidAtData;
import com.hanahearing.reserve.dto.request.InsertReserveReq;
import com.hanahearing.reserve.dto.request.UpdateReserveReq;
import com.hanahearing.reserve.dto.request.UpdateReserveStatusReq;
import com.hanahearing.reserve.dto.request.ValidReserveAtReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface ReserveMapper {

	Long insertReserve(InsertReserveReq req);

	Long insertReserveHearingAidForInsert(InsertReserveReq req);

	Long insertReserveHearingAidForUpdate(UpdateReserveReq req);

	Long updateReserve(UpdateReserveReq req);

	void deleteReserveHearingAid(Long reserveId);

	void deleteReserve(Long reserveId);

	Long updateReserveStatus(UpdateReserveStatusReq req);

	List<ReserveCardData> getReserveForCustomerMiddleCard(GetCustomerMiddleCardReq req);

	List<ReserveValidAtData> getReserveTimesForValidAt(ValidReserveAtReq req);

	ValidReserveAtReq generateValidReserveAtReqBeforeUpdateReserveStatus(Long reserveId);

	ReserveDetailData getReserveDetail(Long reserveId);

	Long getFranchiseIdByReserveId(Long reserveId);
}
