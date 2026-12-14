package com.hanahearing.hqinvoice.mapper;

import com.hanahearing.domain.HqInvoice;
import com.hanahearing.hqinvoice.dto.ChargeProductInfoRes;
import com.hanahearing.hqinvoice.dto.HqInvoiceListRes;
import com.hanahearing.hqinvoice.dto.SearchHqInvoiceReq;
import java.time.LocalDateTime;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface HqInvoiceMapper {


	// 검색
	List<HqInvoiceListRes> getHqInvoiceList(SearchHqInvoiceReq req);

	int getHqInvoiceListCount(SearchHqInvoiceReq req);


	// 상세 조회
	HqInvoice getHqInvoiceDetail(@Param("hqInvoiceId") Integer hqInvoiceId);

	HqInvoice getHqInvoiceInfoByRepairId(@Param("repairId") Long repairId);

	List<HqInvoice> findHqInvoiceByOrdersId(@Param("ordersId") Long ordersId);

	Integer insertHqInvoice(HqInvoice hqInvoice);

	void markIssuedWithKey(@Param("hqInvoiceId") Integer hqInvoiceId,
			@Param("mgtKey") String mgtKey);

	void updateHqInvoice(HqInvoice hqInvoice);


	void deleteHqInvoice(@Param("hqInvoiceId") Integer hqInvoiceId);

	ChargeProductInfoRes getChargeProductInfoByHearingAidId(
			@Param("customerHearingAidId") Long customerHearingAidId);

	List<HqInvoice> selectInvoicesByIds(@Param("ids") List<Long> ids);

	int batchMarkInvoicesPaid(@Param("ids") List<Long> ids);


	int batchMarkIssued(@Param("hqInvoiceIds") List<Long> hqInvoiceIds,
			@Param("issueAt") LocalDateTime issueAt);

	void batchCancelMarkIssued(@Param("hqInvoiceIds") List<Long> invoiceIds);

	void updateHqInvoicePayAvailableFlag(List<Integer> hqInvoiceIdList);
}

