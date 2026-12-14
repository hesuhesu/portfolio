package com.hanahearing.incoming.service;


import com.hanahearing.common.utils.CreateCodeUtils;
import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.domain.Incoming;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.Sale;
import com.hanahearing.experience.dto.model.ExperienceDetailData;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.incoming.dto.IncomingHistoryData;
import com.hanahearing.incoming.dto.IncomingHistoryReq;
import com.hanahearing.incoming.dto.IncomingListRes;
import com.hanahearing.incoming.dto.IncomingSearchReq;
import com.hanahearing.incoming.dto.IncomingSearchRes;
import com.hanahearing.incoming.dto.OrderInfoRes;
import com.hanahearing.incoming.dto.OrderItemRes;
import com.hanahearing.incoming.dto.OrderListReq;
import com.hanahearing.incoming.dto.OrderListRes;
import com.hanahearing.incoming.dto.OrderListSearchRes;
import com.hanahearing.incoming.dto.UpdateIncomingReq;
import com.hanahearing.incoming.mapper.IncomingMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.product.dto.response.IncomingHistoryResponse;
import com.hanahearing.sale.mapper.SaleMapper;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class IncomingService {

	private final IncomingMapper incomingMapper;
	private final OrdersMapper ordersMapper;
	private final SaleMapper saleMapper;
	private final ExperienceMapper experienceMapper;
	private final InventoryService inventoryService;

	/** 입고 목록 sortBy → SQL (화이트리스트) */
	private static final Map<String, String> INCOMING_LIST_SORT = Map.of(
			"incomingCode", ListSortUtils.text("i.incoming_code"),
			"orderCode", ListSortUtils.text("o.order_code"),
			"incomingDate", "i.incoming_date",
			"charge", ListSortUtils.text("u.name"),
			"remark", ListSortUtils.text("i.remark"),
			"centerName", ListSortUtils.text("f.center_name"),
			"productSummary", ListSortUtils.text("s.product_name"));

	//	입고 검색
	public IncomingSearchRes getIncomingList(IncomingSearchReq searchReq) {
		searchReq.setOrderBy(ListSortUtils.resolveOrderBy(
				searchReq.getSortBy(),
				searchReq.getSortDir(),
				INCOMING_LIST_SORT,
				"i.incoming_date DESC, i.created_at DESC"));

		List<IncomingListRes> list = incomingMapper.getIncomingList(searchReq);

		int totalCount = incomingMapper.getIncomingListCount(searchReq);

		IncomingSearchRes result = new IncomingSearchRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;
	}

	//	입고 상세
	public Incoming getIncomingDetail(int incomingId) {

		Incoming incoming = incomingMapper.getIncomingDetail(incomingId);

		if (incoming == null) {

			throw new CommonException(ExceptionCode.INVALID_INCOMING_ID);

		}

		List<Inventory> list = incomingMapper.getInventoryListByIncomingId(incomingId);

		incoming.setInventoryList(list);

		return incoming;

	}


	//	입고 등록
	@Transactional
	public Incoming insertIncoming(Incoming incoming) {

		if (incoming.getInventoryList() == null || incoming.getInventoryList().isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_INCOMING_ITEM_ID);
		}
		int franchiseId = incoming.getFranchiseId();
		int nextIndex = incomingMapper.getIncomingTodayIndex(franchiseId) + 1;

		String newIncomingCode = CreateCodeUtils.createDateIndexCode("I", franchiseId, nextIndex);
		incoming.setIncomingCode(newIncomingCode);
		incomingMapper.insertIncoming(incoming);

		List<Inventory> list = incoming.getInventoryList();

		int incomingId = incoming.getIncomingId();

		for (Inventory inventory : list) {

			if (inventory.getInventoryId() == null || inventory.getInventoryId() == 0) {
				throw new CommonException(ExceptionCode.INVALID_INVENTORY_ID);
			}
			inventory.setIncomingId(incomingId);
			inventory.setFranchiseId(franchiseId);
			inventory.setInventoryStatusIncoming("2");

			// 선결제 품목인 경우 판매 상태에 따라 재고 상태 업데이트
			// (주문 결제에서 이미 inventory_id 연결 완료)
			Long ordersItemId = inventory.getOrdersItemId();
			if (ordersItemId != null) {
				Long saleDetailId = ordersMapper.getSaleDetailIdByOrdersItemId(ordersItemId);
				if (saleDetailId != null) {
					// 판매 상태 확인 후 재고 상태 업데이트
					Long saleId = saleMapper.getSaleIdBySaleDetailId(saleDetailId);
					if (saleId != null) {
						Sale sale = saleMapper.findSaleById(saleId);
						if (sale != null) {
							String saleStatus = sale.getSaleStatus();

							if ("PAID".equals(saleStatus)) {
								// 결제 완료: 재고 상태를 3(판매완료)으로 설정
								inventoryService.updateInventorySaleStatus(
										Long.valueOf(inventory.getInventoryId()), 3
								);
								log.info("선결제 품목 입고 완료 - 재고 상태 업데이트: inventoryId={}, status=3(판매완료), saleId={}",
										inventory.getInventoryId(), saleId);
							} else if ("CANCELED".equals(saleStatus)) {
								// 판매 취소 건은 입고(입고상태)만 완료한다.
								// refundSale이 맞춘 판매상태(보통 1 판매가능)를 판매대기(2)로 되돌리지 않는다.
								log.info(
										"선결제 품목 입고 완료 - 판매 취소 건이므로 판매상태 미변경: inventoryId={}, saleId={}, saleStatus={}",
										inventory.getInventoryId(), saleId, saleStatus);
							} else {
								// 결제 대기 또는 진행중: 재고 상태를 2(판매대기)로 설정
								inventoryService.updateInventorySaleStatus(
										Long.valueOf(inventory.getInventoryId()), 2
								);
								log.info("선결제 품목 입고 완료 - 재고 상태 업데이트: inventoryId={}, status=2(판매대기), saleId={}",
										inventory.getInventoryId(), saleId);
							}
						}
					}
				}

				// 체험 선결제 품목인 경우 체험 상태에 따라 재고 상태 업데이트
				Long experienceDetailId = ordersMapper.getExperienceDetailIdByOrdersItemId(ordersItemId);
				if (experienceDetailId != null) {
					Long experienceId = experienceMapper.getExperienceIdByExperienceDetailId(
							experienceDetailId);
					if (experienceId != null) {
						ExperienceDetailData experience = experienceMapper.getExperienceDetail(
								experienceId);
						if (experience != null) {
							int saleStatus;
							if (experience.getSaleAt() != null) {
								saleStatus = 3;
							} else if (experience.getPaidAt() != null) {
								saleStatus = 7;
							} else {
								saleStatus = 6;
							}
							inventoryService.updateInventorySaleStatus(
									Long.valueOf(inventory.getInventoryId()), saleStatus);
							log.info(
									"체험 선결제 품목 입고 완료 - 재고 상태 업데이트: inventoryId={}, status={}, experienceId={}",
									inventory.getInventoryId(), saleStatus, experienceId);
						}
					}
				}
			}

			// inventory update 후 customer_hearing_aid 동기화
			if (inventory.getSerialNumber() != null && !inventory.getSerialNumber().isEmpty()) {
				incomingMapper.updateCustomerHearingAidSerialByInventory(
						inventory.getInventoryId(),
						inventory.getSerialNumber()
				);
			}

		}

		incomingMapper.updateInventoryForIncoming(list);
//		incomingMapper.saveInventoryList(list);

		checkAndUpdateOrderStatus(incoming.getOrdersId());

		return getIncomingDetail(incoming.getIncomingId());
	}


	// 입고 수정
	@Transactional
	public Incoming updateIncoming(UpdateIncomingReq req) {

		if (req.getInventoryList() == null || req.getInventoryList().isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_INCOMING_ITEM_ID);
		}

		// 1. 입고 정보 업데이트
		incomingMapper.updateIncoming(req);

//		// 2. 기존 inventory id 리스트 조회
//		List<Integer> dbInventoryIds = incomingMapper.getInventoryIdListByIncomingId(req.getIncomingId());
//
//		// 3. 요청에 포함된 inventory id 리스트 추출
//		List<Integer> reqInventoryIds = req.getInventoryList().stream()
//				.map(Inventory::getInventoryId)
//				.filter(Objects::nonNull)
//				.toList();
//
//		// 4. 삭제 대상 ID 계산: DB에는 있는데 요청에는 없는 ID들
//		List<Integer> deleteIdList = dbInventoryIds.stream()
//				.filter(id -> !reqInventoryIds.contains(id))
//				.collect(toList());
//
//		if (!deleteIdList.isEmpty()) {
//			incomingMapper.deleteInventoriesByIds(deleteIdList);
//		}

		if (!req.getInventoryList().isEmpty()) {
			incomingMapper.updateInventoryForIncoming(req.getInventoryList());
		} else {
			throw new CommonException(ExceptionCode.INVALID_INCOMING_ITEM_ID);
		}

		req.getInventoryList().forEach(inventory ->
				incomingMapper.updateCustomerHearingAidSerialByInventory(
						inventory.getInventoryId(), inventory.getSerialNumber())
		);

		checkAndUpdateOrderStatus(req.getIncomingId());

		return getIncomingDetail(req.getIncomingId());
	}

	//	주문 목록 조회
	public OrderListRes getOrderActiveList(OrderListReq req) {

		List<OrderListSearchRes> list = incomingMapper.getOrderActiveList(req);

		int totalCount = incomingMapper.getOrderActiveListCount(req);

		OrderListRes result = new OrderListRes();

		result.setList(list);
		result.setTotalCount(totalCount);

		return result;
	}


	//	주문 상품 조회
	public OrderInfoRes getOrderItemListByOrdersId(int ordersId) {

		OrderInfoRes result = new OrderInfoRes();

		List<OrderItemRes> orderList = incomingMapper.getOrderItemListByOrdersId(ordersId);

		List<Inventory> pendingList = incomingMapper.getPendingOrderItemList(ordersId);

		result.setOrderItemList(orderList);
		result.setPendingItemList(pendingList);

		return result;
	}


	// 주문 건 남은 상품 조회 후 다 입고 됐다면 주문 상태 변경
	public void checkAndUpdateOrderStatus(int ordersId) {
		Integer totalPending = incomingMapper.countPendingQuantityByOrdersId(ordersId);
		if (totalPending != null && totalPending == 0) {
			incomingMapper.updateOrderStatus(ordersId, "2"); // 또는 'received' 등 원하는 상태 코드
		}
	}

	public IncomingHistoryResponse getIncomingHistoryByProduct(IncomingHistoryReq req) {

		List<IncomingHistoryData> list = incomingMapper.getIncomingHistoryByProduct(req);

		int totalCount = incomingMapper.getIncomingHistoryByProductCount(req);

		IncomingHistoryResponse res = new IncomingHistoryResponse();

		res.setList(list);
		res.setTotalCount(totalCount);

		return res;
	}


	//	입고 취소
	@Transactional
	public void cancelIncoming(int incomingId) {

		// Step 1: 이미 판매된 재고가 있으면 취소 불가
		int soldCount = incomingMapper.countSoldInventoryByIncomingId(incomingId);
		if (soldCount > 0) {
			throw new CommonException(ExceptionCode.CANNOT_CANCEL_INCOMING_WITH_SOLD_ITEM);
		}

		int ordersId = incomingMapper.getOrdersIdByIncoming(incomingId);

		// Step 2: 입고 상태 is_deleted = true 처리
		incomingMapper.markIncomingAsDeleted(incomingId);

		// Step 3: 해당 입고의 재고는 incoming_id NULL 처리, 입고상태 초기화
		incomingMapper.nullifyInventoryByIncomingId(incomingId);

//	 해당 주문 건 상태 변경
		incomingMapper.updateOrderStatus(ordersId, "1");
	}

	// 본부용 입고 등록
	@Transactional
	public Incoming insertIncomingForHQ(Incoming incoming) {
		if (incoming.getInventoryList() == null || incoming.getInventoryList().isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_INCOMING_ITEM_ID);
		}
		if(incoming.getFranchiseId() == null || incoming.getFranchiseId() == 0) {
			throw new CommonException(ExceptionCode.PLEASE_SELECT_FRANCHISE);
		}
		int franchiseId = incoming.getFranchiseId();
		int nextIndex = incomingMapper.getIncomingTodayIndex(franchiseId) + 1;

		String newIncomingCode = CreateCodeUtils.createDateIndexCode("I", franchiseId, nextIndex);
		incoming.setIncomingCode(newIncomingCode);
		incomingMapper.insertIncoming(incoming);

		List<Inventory> list = incoming.getInventoryList();

		int incomingId = incoming.getIncomingId();



		for (Inventory inventory : list) {

			inventory.setIncomingId(incomingId);
			inventory.setFranchiseId(franchiseId);
			inventory.setInventoryStatusIncoming("2");
			inventory.setInventoryStatusSale(1);

			// inventory update 후 customer_hearing_aid 동기화
			if (inventory.getSerialNumber() != null && !inventory.getSerialNumber().isEmpty()) {
				incomingMapper.updateCustomerHearingAidSerialByInventory(
						inventory.getInventoryId(),
						inventory.getSerialNumber()
				);
			}

		}
		inventoryService.insertInventoryList(list);
		incomingMapper.updateInventoryForIncoming(list);
//		incomingMapper.saveInventoryList(list);

		checkAndUpdateOrderStatus(incoming.getOrdersId());

		return getIncomingDetail(incoming.getIncomingId());
	}
}
