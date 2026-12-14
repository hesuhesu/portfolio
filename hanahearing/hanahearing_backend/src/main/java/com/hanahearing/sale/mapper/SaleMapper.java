package com.hanahearing.sale.mapper;

import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.domain.Sale;
import com.hanahearing.sale.dto.model.InsertSaleBasicData;
import com.hanahearing.sale.dto.model.InsertSaleItemData;
import com.hanahearing.sale.dto.model.PresaleItemData;
import com.hanahearing.sale.dto.model.SaleCardData;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.dto.model.SaleDetailPayData;
import com.hanahearing.sale.dto.model.SaleFileData;
import com.hanahearing.sale.dto.model.SaleListItemData;
import com.hanahearing.sale.dto.model.UpdateSaleBasicData;
import com.hanahearing.sale.dto.model.UpdateSaleItemData;
import com.hanahearing.sale.dto.request.GetSaleListReq;
import com.hanahearing.sale.dto.request.RequestMobileSalePaymentCheckReq;
import com.hanahearing.sale.dto.request.UpdateSalePaymentPayDateReq;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import com.hanahearing.sale.dto.response.GetSaleTotalPricePerStatusRes;
import com.hanahearing.van.dto.model.PaymentItemData;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SaleMapper {

	List<SaleListItemData> getSaleList(GetSaleListReq req);

	Long getSaleListCount(GetSaleListReq req);

	GetSaleDetailRes getSaleDetailBySaleId(Long saleId);

	List<SaleDetailItemData> getSaleDetailItemBySaleId(Long saleId);

	SaleDetailPayData getSalePaySumBySaleId(Long saleId);

	List<PaymentItemData> getSalePayItemBySaleId(Long saleId);

	Long insertSaleDetail(InsertSaleBasicData data);

	Long insertSaleDetailItem(InsertSaleItemData item);

	Long updateSaleDetailSaleStatus(Long saleId, String newStatus);

	Long updateSaleDetail(UpdateSaleBasicData data);

	Long updateSaleDetailItem(UpdateSaleItemData item);

	List<SaleCardData> getSaleForCustomerMiddleCard(GetCustomerMiddleCardReq req);

	Long updateSaleDeliverSignature(Long saleId, String url, String key, String orgName);

	Long updateSaleDeliver(Long saleId, boolean deliverFlag);

	SaleFileData getSaleDeliverBySaleId(Long saleId);

	Long deleteSaleDeliver(Long saleId);

	SaleDetailItemData getSaleDetailItemData(Long saleDetailId);

	Long getFranchiseIdBySaleId(Long saleId);

	// 선결제상품 관련 메소드
	List<PresaleItemData> getPresaleList(
			@Param("franchiseId") Integer franchiseId,
			@Param("customerName") String customerName,
			@Param("productName") String productName,
			@Param("excludeSaleDetailIds") List<Long> excludeSaleDetailIds,
			@Param("limit") Integer limit,
			@Param("offset") Integer offset
	);

	Integer getPresaleCount(
			@Param("franchiseId") Integer franchiseId,
			@Param("customerName") String customerName,
			@Param("productName") String productName,
			@Param("excludeSaleDetailIds") List<Long> excludeSaleDetailIds
	);

	void updateSaleStatus(@Param("saleId") Long saleId, @Param("saleStatus") String saleStatus);

	Sale findSaleById(@Param("saleId") Long saleId);

	Long getSaleIdBySaleDetailId(@Param("saleDetailId") Long saleDetailId);

	// sale_detail의 inventory_id 업데이트 (주문 결제 시 호출)
	void updateSaleDetailInventoryId(
			@Param("saleDetailId") Long saleDetailId,
			@Param("inventoryId") Integer inventoryId
	);

	// 판매 취소 시 sale_detail의 inventory_id를 NULL로 설정
	void clearSaleDetailInventoryIdBySaleId(@Param("saleId") Long saleId);

	// inventory_id로 sale_detail_id 조회 (제조사 취소 시 선결제 재연결용)
	Long findSaleDetailIdByInventoryId(@Param("inventoryId") Integer inventoryId);

	// sale_detail의 inventory_id를 NULL로 초기화 (제조사 취소 시 선결제 재연결용)
	void clearSaleDetailInventoryId(@Param("saleDetailId") Long saleDetailId);

	Boolean requestMobilePaymentCheck(RequestMobileSalePaymentCheckReq req);

	void updateSaleDetailSide(Long saleDetailId, String side);

	Integer deleteSaleDetailItem(Long saleId);

	Long getTotalSalePrice(GetSaleListReq req);

	List<GetSaleTotalPricePerStatusRes> getSaleStatusTotalPrice(GetSaleListReq req);

	Integer deleteSaleDetailItemBySaleDetailId(Long saleDetailId);

	Integer updateOrdersItemSaleDetailId(Long targetDetailId, Long paramSaleDetailId);

	Integer updateSalePaymentPayDate(UpdateSalePaymentPayDateReq req);

	/** 판매 결제 이력의 판매 ID. 판매 결제가 아니면 null */
	Long getSaleIdBySalesPurchaseHistoryId(
			@Param("salesPurchaseHistoryId") Long salesPurchaseHistoryId);

	/** 판매계약서 PDF 최초 출력 시각 기록(이미 있으면 유지) */
	int markSaleContractPdfPrinted(@Param("saleId") Long saleId);

	/** 인도완료증 PDF 최초 출력 시각 기록(이미 있으면 유지) */
	int markSaleDeliverPdfPrinted(@Param("saleId") Long saleId);
}
