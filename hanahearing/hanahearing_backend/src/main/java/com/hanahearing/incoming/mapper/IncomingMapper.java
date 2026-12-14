package com.hanahearing.incoming.mapper;

import com.hanahearing.domain.Incoming;
import com.hanahearing.domain.Inventory;
import com.hanahearing.incoming.dto.IncomingHistoryData;
import com.hanahearing.incoming.dto.IncomingHistoryReq;
import com.hanahearing.incoming.dto.IncomingListRes;
import com.hanahearing.incoming.dto.IncomingSearchReq;
import com.hanahearing.incoming.dto.OrderItemRes;
import com.hanahearing.incoming.dto.OrderListReq;
import com.hanahearing.incoming.dto.OrderListSearchRes;
import com.hanahearing.incoming.dto.UpdateIncomingReq;
import java.util.List;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;


@Mapper
public interface IncomingMapper {


	//	입고 조회(검색)
	List<IncomingListRes> getIncomingList(IncomingSearchReq searchReq);

	int getIncomingListCount(IncomingSearchReq searchReq);

	int getIncomingTodayIndex(int franchiseId);


	//	입고 상세 조회
	Incoming getIncomingDetail(int incomingId);

	// 입고 품목(재고) 조회
	List<Inventory> getInventoryListByIncomingId(int incomingId);

	// 입고 품목 id list 조회
	List<Integer> getInventoryIdListByIncomingId(int incomingId);

	// 주문 목록 조회
	List<OrderListSearchRes> getOrderActiveList(OrderListReq req);

	int getOrderActiveListCount(OrderListReq req);

	// 주문 상품 조회
	List<OrderItemRes> getOrderItemListByOrdersId(int ordersId);

	// 입고 품목 조회
	List<Inventory> getPendingOrderItemList(int ordersId);


	//	입고 안된 주문 품목 조회
	Integer countPendingQuantityByOrdersId(int ordersId);

	//	상품 상세에서 입고 내역 조회
	List<IncomingHistoryData> getIncomingHistoryByProduct(IncomingHistoryReq req);

	int getIncomingHistoryByProductCount(IncomingHistoryReq req);


	//	입고 등록
	void insertIncoming(Incoming incoming);


	// 입고 품목(재고) 등록/수정
	void saveInventoryList(List<Inventory> list);

	//	재고 상태 변경
	void updateInventoryForIncoming(List<Inventory> list);

	//	고객 보청기 정보 변경
	void updateCustomerHearingAidSerialByInventory(Integer inventoryId, String serialNumber);

	void updateCustomerHearingAidSideByInventory(Integer inventoryId, String side);


	//	입고 수정
	void updateIncoming(UpdateIncomingReq req);

	//	주문 상태 수정
	void updateOrderStatus(int ordersId, String status);


	//	입고품목 삭제
	void deleteInventoriesByIds(List<Integer> list);

// 입고 취소

	//	판매된 재고 파악
	int countSoldInventoryByIncomingId(@Param("incomingId") int incomingId);

	int getOrdersIdByIncoming(@Param("incomingId") int incomingId);

	// 입고 삭제 처리
	void markIncomingAsDeleted(@Param("incomingId") int incomingId);

	// 해당 입고건의 재고 상태 초기화
	void nullifyInventoryByIncomingId(@Param("incomingId") int incomingId);


}
