package com.hanahearing.orders.scheduler;

import com.hanahearing.domain.OrdersItemDocumentFile;
import com.hanahearing.exception.OrdersException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.orders.mapper.OrdersMapper;
import com.hanahearing.purchase.dto.SalesPurchaseHistoryData;
import com.hanahearing.purchase.mapper.PurchaseMapper;
import com.hanahearing.purchase.mapper.SalesPurchaseHistoryMapper;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.Scheduled;

@Configuration
@Profile("!staging")
@RequiredArgsConstructor
@Slf4j
public class OrdersScheduler {

	private final OrdersMapper ordersMapper;
	private final PurchaseMapper purchaseMapper;
	private final CommonFileManager commonFileManageManager;
	private final SalesPurchaseHistoryMapper salesPurchaseHistoryMapper;

	/**
	 * 1시간마다 실행되는 주문 처리 스케줄러 매시 정각에 실행 (예: 09:00, 10:00, 11:00...)
	 */
	@Scheduled(cron = "0 0 * * * *") // 매시 정각
	public void deleteUselessOrders() {

		var orders = ordersMapper.findUnfinishedOrders();

		orders.forEach(order -> {
			Long ordersId = order.getOrdersId();
			int franchiseId = order.getFranchiseId();
			// 연관된 데이터를 역순으로 삭제 단, 실제파일은 마지막에 삭제
			var orderMap = ordersMapper.selectOrdersKeyTree(ordersId);
			try {
				List<OrdersItemDocumentFile> files = new ArrayList<>();
				var ordersItemIds = orderMap.getOrdersItemIds();
				if (!ordersItemIds.isEmpty()) {
					ordersItemIds.forEach(ordersItemId -> {
						var ordersItemDocumentIds = ordersItemId.getOrdersItemDocumentIds();
						if (!ordersItemDocumentIds.isEmpty()) {
							ordersItemDocumentIds.forEach(ordersItemDocumentId -> {
								var ordersItemDocumentFileIds = ordersItemDocumentId.getOrdersItemDocumentFileIds();
								if (!ordersItemDocumentFileIds.isEmpty()) {
									ordersItemDocumentId.getOrdersItemDocumentFileIds()
											.forEach(ordersItemDocumentFileId -> {
												files.add(OrdersItemDocumentFile.builder()
														.ordersItemDocumentFileId(
																ordersItemDocumentFileId.getOrdersItemDocumentFileId())
														.fileKey(ordersItemDocumentFileId.getFileKey())
														.fileOrgname(ordersItemDocumentFileId.getFileOrgname())
														.build());
											});
								}
								// 1. orders_item_document_file 삭제
								ordersMapper.deleteOrdersItemDocumentFileByDocumentId(
										ordersItemDocumentId.getOrdersItemDocumentId());
							});
						}
						// 2. 주문서 삭제
						ordersMapper.deleteOrdersItemDocumentByOrdersItemId(ordersItemId.getOrdersItemId());
					});
				}

				// 3. 주문 품목 삭제
				ordersMapper.deleteOrdersItemByOrdersId(orderMap.getOrdersId());

				// 4. 매입 기록 삭제 (기존 메소드 활용)
				Long purchaseId = purchaseMapper.findPurchaseIdByOrdersId(ordersId);
				if (purchaseId != null) {
					SalesPurchaseHistoryData historyData = salesPurchaseHistoryMapper.findPurchaseHistoryAsRef(
							purchaseId);
					if (historyData != null) {
						salesPurchaseHistoryMapper.updateHistoryAsDeleted(
								historyData.getSalesPurchaseHistoryId());
					}
				}

				purchaseMapper.deletePurchaseByOrdersId(ordersId);

				// 5. 주문 삭제
				ordersMapper.deleteOrdersById(ordersId);

				for (OrdersItemDocumentFile file : files) {
					try {
						commonFileManageManager.deleteFile(file.getFileKey(), file.getFileOrgname(),
								"orders_item_document");
					} catch (Exception e) {
						log.warn("파일 삭제 실패: {}", file.getFileUrl(), e);
					}
				}

				log.info("스케줄링 : 미결제 주문 삭제 완료: ordersId={}, franchiseId={}",
						ordersId, franchiseId);
			} catch (Exception e) {
				log.error("스케줄링 : 주문 삭제 중 오류 발생: ordersId={}", ordersId, e);
				throw new OrdersException(ExceptionCode.ORDERS_DELETE_FAILED);
			}
		});

	}
}
