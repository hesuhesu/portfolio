package com.hanahearing.orders.mapper;

import com.hanahearing.domain.CategoryTree;
import com.hanahearing.domain.HearingAidOutput;
import com.hanahearing.domain.HearingAidType;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.Manufacturer;
import com.hanahearing.domain.Orders;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.OrdersItemDocument;
import com.hanahearing.domain.OrdersItemDocumentFile;
import com.hanahearing.domain.OrdersPayment;
import com.hanahearing.domain.OrdersPaymentInicis;
import com.hanahearing.domain.PaymentCancelFailLog;
import com.hanahearing.domain.PgCancelLog;
import com.hanahearing.domain.Platform;
import com.hanahearing.domain.ProductCategory;
import com.hanahearing.domain.ProductDetailView;
import com.hanahearing.orders.dto.FindOrdersData;
import com.hanahearing.orders.dto.FindOrdersItemByOrdersData;
import com.hanahearing.orders.dto.GetOrdersData;
import com.hanahearing.orders.dto.OrdersKeyTree;
import com.hanahearing.orders.dto.req.FindOrdersReq;
import com.hanahearing.orders.dto.req.FindProductForOrdersReq;
import com.hanahearing.orders.dto.res.GetEarMoldRes;
import java.util.List;
import java.util.Set;

import com.hanahearing.taxinvoice.dto.OrdersItemJoin;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface OrdersMapper {

	/*
			상품 관련 조회
			*/
//    // 모든 보청기 종류 조회
//    List<FindAidCategoryRes> findAllAidCategoryListForOrders();
//    // 모든 제조사 종류 조회
//    List<FindAidManufacturerRes> findAllAidManufacturerListForOrders();
//    // 모든 브랜드 종류 조회
//    List<FindAidPlatformRes> findAllAidPlatformListForOrders();
//    // 모든 타입 종류 조회
//    List<FindAidTypeRes> findAllAidTypeListForOrders();
//    // 모든 출력 종류 조회
//    List<FindAidOutputTypeRes> findAllAidOutputTypeListOrders();
	// 모든 제품 조회
	List<ProductCategory> findAllProductCategory();

	// 모든 제조사 조회
	List<Manufacturer> findAllManufacturer();

	// 보청기 별 카테고리 트리 조회
	List<CategoryTree> findCategoryTreeByProductCategoryId(Integer productCategoryId);

	// 제조사 ID로 제조사 목록 조회
	List<Manufacturer> findManufacturerByIdSet(Set<Integer> idSet);

	// 보청기 및 제조사 별 카테고리 트리 조회
	List<CategoryTree> findCategoryTreeByProductCategoryIdAndManufacturerId(Integer productCategoryId,
			Integer manufacturerId);

	// categoryTreeList로 platform 조회
	List<Platform> findPlatformByCategoryTreeList(List<CategoryTree> categoryTreeList);

	// categoryTreeList로 aid_type 조회
	List<HearingAidType> findHearingAidTypeByCategoryTreeList(List<CategoryTree> categoryTreeList);

	// categoryTreeList로 aid_output 조회
	List<HearingAidOutput> findHearingAidOutputByCategoryTreeList(
			List<CategoryTree> categoryTreeList);

	// 주문을 위한 상품 조회
	List<ProductDetailView> findProductViewForOrders(FindProductForOrdersReq req);

	// 주문을 위한 상품 조회 시 totalCount 조회
	int findProductViewForOrdersCount(FindProductForOrdersReq req);
    /*
        상품 관련 조회
        */




    /*
        주문 CRUD
        */

	// 미진행 주문 조회
	List<Orders> findUnfinishedOrders();

	// 오늘 날짜 기준 주문 순번 조회
	int getOrdersTodayIndex(Integer franchiseId);

	// 주문 생성하기
	void createOrders(Orders orders);

	// 주문 상품 생성하기
	void createOrdersItem(OrdersItem ordersItem);

	// 주문 상품 주문서 파일 생성하기
	void createOrdersItemDocumentFile(OrdersItemDocumentFile ordersItemDocumentFile);

	// 주문 결제 정보 생성하기
	void createOrdersPayment(OrdersPayment ordersPayment);

	// 주문 상품 주문서 생성하기
	void createOrdersItemDocument(OrdersItemDocument ordersItemDocument);

	// 주문관리에서 주문 목록 조회하기
	List<FindOrdersData> findOrdersRes(FindOrdersReq req);

	// 주문관리에서 주문 목록 조회 시 totalSize 조회하기
	int findOrdersResSize(FindOrdersReq req);

	// 주문 관리에서 주문 상세 조회 시 주문 데이터 조회하기
	GetOrdersData getOrdersData(Long ordersId, Integer manufacturerId);

	// 주문 관리에서 주문 상세 조회 시 주문 상품 목록 데이터 조회하기
	List<FindOrdersItemByOrdersData> findOrdersItemDataByOrdersId(Long ordersId, List<Integer> manufacturerIds);

	// 주문 ID로 주문 결제 정보 조회하기
	OrdersPayment getOrdersPaymentByOrdersId(Long ordersId);

	// 주문 상품 ID로 주문서 조회
	OrdersItemDocument getOrdersItemDocumentByOrdersItemId(Long ordersItemId);

	// 주문서 ID로 주문서 파일 조회
	OrdersItemDocumentFile getOrdersItemDocumentFileByOrdersItemDocumentId(Long ordersItemDocumentId);

//	R 파일
	OrdersItemDocumentFile getOrdersItemDocumentRightFileByOrdersItemDocumentId(Long ordersItemDocumentId);

	// 이니시스 결제 데이터 생성
	void createOrdersPaymentInicis(OrdersPaymentInicis ordersPaymentInicis);

	// 이니시스 망취소 실패 시 비상용 로그 데이터 생성
	void createPaymentCancelFailLog(PaymentCancelFailLog paymentCancelFailLog);

	// 주문 ID로 주문 조회
	Orders getOrdersById(Long ordersId);

	// 주문 ID로 이니시스 결제 데이터 조회
	OrdersPaymentInicis getOrdersPaymentInicisByOrdersId(Long ordersId);

	// 전체 주문 결제취소 시 이니시스 환불 데이터 생성
	void createPgCancelLogOfWType(PgCancelLog pgCancelLog);

	// 부분 주문 결제취소 시 이니시스 환불 데이터 생성
	void createPgCancelLogOfPType(PgCancelLog pgCancelLog);

	// 주문 상품 조회하기
	List<OrdersItemJoin> findOrdersItemByOrdersId(Long ordersId);

//	주문에서 이어몰드 상품 조회
	List<GetEarMoldRes> findEarMoldItemsByOrdersId(Long ordersId);

	// 재고 생성
	void createInventoryList(List<Inventory> inventoryList);

	// 주문 상태 업데이트
	void updateOrdersStatus(Orders orders);

	// 결제 기록에 세금계산서 번호 업데이트
	void updateOrdersPaymentTaxInvoiceNo(Long ordersPaymentId, String taxInvoiceNo);

	// 주문 삭제 관련 메소드들
	OrdersKeyTree selectOrdersKeyTree(Long ordersId);
	void deleteOrdersItemDocumentFileByDocumentId(Long documentId);
	void deleteOrdersItemDocumentByOrdersItemId(Long ordersItemId);
	void deleteOrdersItemByOrdersId(Long ordersId);
	void deleteOrdersById(Long ordersId);

    // 주문 처리
    void check(Integer userId, Long ordersId);

    // 세금발행번호 Orders_Item 에 연결
    int updateOrdersItemTaxMgtNum(Long id, String taxMgtNum);

    // Sale ID로 OrdersItem 조회 (보험 청구서용)
    OrdersItem getOrdersItemBySaleId(Long saleId);

		OrdersItem getOrdersItemById(Long ordersItemId);

	// OrdersItemId로 SaleDetailId 조회 (입고 처리 시 sale_detail 업데이트용)
	Long getSaleDetailIdByOrdersItemId(Long ordersItemId);

	// sale_detail_id로 orders_item 조회 (제조사 취소 시 선결제 재연결용)
	OrdersItem findOrdersItemBySaleDetailId(@org.apache.ibatis.annotations.Param("saleDetailId") Long saleDetailId);

	// orders_item의 sale_detail_id 연결 끊기 (제조사 취소 시 presale/list 조회 복원용)
	Long clearSaleDetailIdFromOrdersItem(@org.apache.ibatis.annotations.Param("ordersItemId") Long ordersItemId);

	Long getExperienceDetailIdByOrdersItemId(Long ordersItemId);

	OrdersItem findOrdersItemByExperienceDetailId(
			@org.apache.ibatis.annotations.Param("experienceDetailId") Long experienceDetailId);

	Long clearExperienceDetailIdFromOrdersItem(
			@org.apache.ibatis.annotations.Param("ordersItemId") Long ordersItemId);

	void clearExperienceDetailIdByExperienceDetailId(
			@org.apache.ibatis.annotations.Param("experienceDetailId") Long experienceDetailId);
}
