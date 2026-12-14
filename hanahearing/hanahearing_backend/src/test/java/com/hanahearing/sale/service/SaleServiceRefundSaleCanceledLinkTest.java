package com.hanahearing.sale.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.hanahearing.domain.Inventory;
import com.hanahearing.domain.OrdersItem;
import com.hanahearing.domain.User;
import com.hanahearing.incoming.mapper.IncomingMapper;
import com.hanahearing.inventory.mapper.InventoryMapper;
import com.hanahearing.inventory.service.InventoryService;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.product.mapper.ProductMapper;
import com.hanahearing.returns.service.ReturnsService;
import com.hanahearing.sale.dto.model.RefundSaleItemData;
import com.hanahearing.sale.dto.model.SaleDetailData;
import com.hanahearing.sale.dto.model.SaleDetailItemData;
import com.hanahearing.sale.dto.model.SaleDetailPayData;
import com.hanahearing.sale.dto.request.RefundSaleReq;
import com.hanahearing.sale.dto.response.GetSaleDetailRes;
import com.hanahearing.sale.mapper.SaleMapper;
import java.util.Collections;
import java.util.List;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

/**
 * 판매 취소 시 orders_item.sale_detail_id 연결 해제와 기타판매 반품완료(5) 경로를 검증한다.
 */
@ExtendWith(MockitoExtension.class)
class SaleServiceRefundSaleCanceledLinkTest {

	@Mock
	private ProductMapper productMapper;
	@Mock
	private SaleMapper saleMapper;
	@Mock
	private ReturnsService returnsService;
	@Mock
	private InventoryService inventoryService;
	@Mock
	private InventoryMapper inventoryMapper;
	@Mock
	private IncomingMapper incomingMapper;
	@Mock
	private OrdersMapper ordersMapper;

	@InjectMocks
	private SaleService saleService;

	@Test
	@DisplayName("선결제 판매 취소 시 orders_item.sale_detail_id를 끊는다")
	void prepaidRefund_clearsOrdersItemSaleDetailId() {
		stubSaleDetail(88L, 30L, null, 100L);
		when(saleMapper.updateSaleDetailSaleStatus(88L, "CANCELED")).thenReturn(1L);
		when(ordersMapper.findOrdersItemBySaleDetailId(30L)).thenReturn(
				OrdersItem.builder().ordersItemId(20L).saleDetailId(30L).build());

		String message = saleService.refundSale(user(), RefundSaleReq.builder()
				.saleId(88L)
				.refundSaleItemDataList(List.of(RefundSaleItemData.builder()
						.inventoryId(null)
						.refundType(null)
						.build()))
				.build());

		assertThat(message).isEqualTo("취소되었습니다.");
		verify(ordersMapper).clearSaleDetailIdFromOrdersItem(20L);
		verify(inventoryService, never()).updateInventorySaleStatus(anyLong(), eq(2));
		verify(inventoryService, never()).updateInventorySaleStatus(anyLong(), eq(5));
	}

	@Test
	@DisplayName("기타판매 취소는 재고를 반품완료(5)로 닫고 주문 연결도 끊는다")
	void miscRefund_stillClosesInventoryAsReturned() {
		stubSaleDetail(88L, 31L, 900L, 99999999L);
		when(saleMapper.updateSaleDetailSaleStatus(88L, "CANCELED")).thenReturn(1L);
		when(inventoryMapper.getInventoryById(900L)).thenReturn(Inventory.builder()
				.inventoryId(900)
				.productId(99999999)
				.build());
		when(ordersMapper.findOrdersItemBySaleDetailId(31L)).thenReturn(null);

		saleService.refundSale(user(), RefundSaleReq.builder()
				.saleId(88L)
				.refundSaleItemDataList(List.of(RefundSaleItemData.builder()
						.inventoryId(900L)
						.build()))
				.build());

		verify(inventoryService).updateInventorySaleStatus(900L, 5);
		verify(ordersMapper, never()).clearSaleDetailIdFromOrdersItem(anyLong());
	}

	/** 결제 취소가 끝난 판매 상세를 조회할 수 있게 스텁한다. */
	private void stubSaleDetail(Long saleId, Long saleDetailId, Long inventoryId, Long productId) {
		GetSaleDetailRes detail = GetSaleDetailRes.builder()
				.saleId(saleId)
				.basicData(SaleDetailData.builder()
						.saleId(saleId)
						.franchiseId(10)
						.isDelivered(false)
						.build())
				.itemDataList(List.of(SaleDetailItemData.builder()
						.saleDetailId(saleDetailId)
						.saleId(saleId)
						.inventoryId(inventoryId)
						.productId(productId)
						.build()))
				.payData(SaleDetailPayData.builder()
						.payItemDataList(Collections.emptyList())
						.build())
				.build();
		when(saleMapper.getSaleDetailBySaleId(saleId)).thenReturn(detail);
		when(saleMapper.getSalePaySumBySaleId(saleId)).thenReturn(detail.getPayData());
		when(saleMapper.getSalePayItemBySaleId(saleId)).thenReturn(Collections.emptyList());
	}

	private User user() {
		return User.builder().userId(1).build();
	}
}
