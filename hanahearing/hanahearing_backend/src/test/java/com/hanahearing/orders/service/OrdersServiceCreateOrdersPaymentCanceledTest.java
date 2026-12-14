package com.hanahearing.orders.service;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.account.deposit.mapper.DepositMapper;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.Orders;
import com.hanahearing.domain.Sale;
import com.hanahearing.domain.User;
import com.hanahearing.experience.mapper.ExperienceMapper;
import com.hanahearing.franchise.mapper.FranchiseMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.dto.req.CreateOrdersPaymentReq;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.sale.mapper.SaleMapper;
import com.hanahearing.taxinvoice.dto.OrdersItemJoin;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * 선결제 판매를 먼저 취소한 뒤 주문 결제 시 취소 판매에 재고를 다시 묶지 않는지 검증한다.
 */
@ExtendWith(MockitoExtension.class)
class OrdersServiceCreateOrdersPaymentCanceledTest {

	@Mock
	private OrdersMapper ordersMapper;
	@Mock
	private SaleMapper saleMapper;
	@Mock
	private ExperienceMapper experienceMapper;
	@Mock
	private DepositMapper depositMapper;
	@Mock
	private FranchiseMapper franchiseMapper;
	@Mock
	private InventoryService inventoryService;

	@InjectMocks
	private OrdersService ordersService;

	@Test
	@DisplayName("연결된 판매가 CANCELED면 inventory 재연결 및 판매대기(2) 처리를 하지 않는다")
	void canceledSale_skipsRebindAndWaitingStatus() {
		stubPaymentBase("CANCELED");

		ordersService.createOrdersPayment(user(), 11L, waitingPostpaidReq(), 10);

		verify(saleMapper, never()).updateSaleDetailInventoryId(eq(30L), any());
		verify(inventoryService, never()).updateInventorySaleStatus(eq(500L), eq(2));
	}

	@Test
	@DisplayName("연결된 판매가 PENDING이면 inventory를 묶고 판매대기(2)로 설정한다")
	void pendingSale_bindsInventoryAndSetsWaiting() {
		stubPaymentBase("PENDING");

		ordersService.createOrdersPayment(user(), 11L, waitingPostpaidReq(), 10);

		verify(saleMapper).updateSaleDetailInventoryId(30L, 500);
		verify(inventoryService).updateInventorySaleStatus(500L, 2);
	}

	/** 주문 결제 공통 스텁. paymentStatus=W 로 세금계산서/거래명세서 분기를 타지 않는다. */
	private void stubPaymentBase(String saleStatus) {
		when(ordersMapper.getOrdersPaymentByOrdersId(11L)).thenReturn(null);
		when(franchiseMapper.getFranchiseDetail(10)).thenReturn(Franchise.builder()
				.franchiseId(10)
				.franchiseCode("G")
				.build());

		Orders orders = new Orders("O10_20260101_001", 10, 1);
		orders.setOrdersId(11L);
		when(ordersMapper.getOrdersById(11L)).thenReturn(orders);
		when(depositMapper.findDepositBalance(10)).thenReturn(0L);

		OrdersItemJoin item = new OrdersItemJoin();
		item.setOrdersItemId(20L);
		item.setSaleDetailId(30L);
		item.setExperienceDetailId(null);
		item.setQuantity(1);
		item.setProductId(100);
		item.setEarSide("Lt");
		when(ordersMapper.findOrdersItemByOrdersId(11L)).thenReturn(List.of(item));

		doAnswer(invocation -> {
			List<Inventory> inventoryList = invocation.getArgument(0);
			inventoryList.get(0).setInventoryId(500);
			return null;
		}).when(ordersMapper).createInventoryList(anyList());

		when(saleMapper.getSaleIdBySaleDetailId(30L)).thenReturn(40L);
		when(saleMapper.findSaleById(40L)).thenReturn(Sale.builder()
				.saleId(40L)
				.saleStatus(saleStatus)
				.build());
	}

	private CreateOrdersPaymentReq waitingPostpaidReq() {
		CreateOrdersPaymentReq req = new CreateOrdersPaymentReq();
		req.setPaymentPrice(1000L);
		req.setPaymentMethod("P");
		req.setPaymentStatus("W");
		req.setTaxInvoiceIssued("N");
		return req;
	}

	private User user() {
		return User.builder().userId(1).build();
	}
}
