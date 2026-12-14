package com.hanahearing.incoming.service;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.domain.Incoming;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.Sale;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.incoming.mapper.IncomingMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.sale.mapper.SaleMapper;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * 선결제 판매 취소 후 입고 시 판매대기(2)로 되돌리지 않는지 검증한다.
 */
@ExtendWith(MockitoExtension.class)
class IncomingServiceInsertIncomingCanceledTest {

	@Mock
	private IncomingMapper incomingMapper;
	@Mock
	private OrdersMapper ordersMapper;
	@Mock
	private SaleMapper saleMapper;
	@Mock
	private ExperienceMapper experienceMapper;
	@Mock
	private InventoryService inventoryService;

	@InjectMocks
	private IncomingService incomingService;

	@BeforeEach
	void stubIncomingPersistence() {
		when(incomingMapper.getIncomingTodayIndex(anyInt())).thenReturn(0);
		when(incomingMapper.getIncomingDetail(anyInt())).thenAnswer(invocation -> {
			Incoming detail = new Incoming();
			detail.setIncomingId(invocation.getArgument(0));
			detail.setFranchiseId(10);
			return detail;
		});
		when(incomingMapper.getInventoryListByIncomingId(anyInt())).thenReturn(List.of());
		when(incomingMapper.countPendingQuantityByOrdersId(anyInt())).thenReturn(1);
	}

	@Test
	@DisplayName("연결된 판매가 CANCELED면 입고는 완료하되 판매상태를 2로 바꾸지 않는다")
	void canceledSale_skipsSaleWaitingStatus() {
		Incoming incoming = prepaidIncoming("CANCELED");

		incomingService.insertIncoming(incoming);

		verify(incomingMapper).updateInventoryForIncoming(any());
		verify(inventoryService, never()).updateInventorySaleStatus(eq(500L), eq(2));
		verify(inventoryService, never()).updateInventorySaleStatus(eq(500L), eq(3));
	}

	@Test
	@DisplayName("연결된 판매가 PAID면 입고 후 판매완료(3)로 설정한다")
	void paidSale_setsSoldStatus() {
		Incoming incoming = prepaidIncoming("PAID");

		incomingService.insertIncoming(incoming);

		verify(inventoryService).updateInventorySaleStatus(eq(500L), eq(3));
	}

	@Test
	@DisplayName("연결된 판매가 PENDING이면 입고 후 판매대기(2)로 설정한다")
	void pendingSale_setsWaitingStatus() {
		Incoming incoming = prepaidIncoming("PENDING");

		incomingService.insertIncoming(incoming);

		verify(inventoryService).updateInventorySaleStatus(eq(500L), eq(2));
	}

	/** 선결제 입고 요청과 판매 상태 조회 스텁을 한 세트로 만든다. */
	private Incoming prepaidIncoming(String saleStatus) {
		Inventory inventory = new Inventory();
		inventory.setInventoryId(500);
		inventory.setOrdersItemId(20L);
		inventory.setSerialNumber(null);

		Incoming incoming = new Incoming();
		incoming.setFranchiseId(10);
		incoming.setOrdersId(7);
		incoming.setIncomingId(0);
		incoming.setInventoryList(List.of(inventory));

		when(ordersMapper.getSaleDetailIdByOrdersItemId(20L)).thenReturn(30L);
		when(saleMapper.getSaleIdBySaleDetailId(30L)).thenReturn(40L);
		when(saleMapper.findSaleById(40L)).thenReturn(Sale.builder()
				.saleId(40L)
				.saleStatus(saleStatus)
				.build());
		when(ordersMapper.getExperienceDetailIdByOrdersItemId(20L)).thenReturn(null);

		return incoming;
	}
}
