package com.hanahearing.purchase.mapper;

import com.hanahearing.domain.SalesPurchaseHistory;
import com.hanahearing.purchase.dto.SalesPurchaseHistoryData;
import java.time.LocalDate;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface SalesPurchaseHistoryMapper {

	Long insert(SalesPurchaseHistory history);

	void updateHistory(
			@Param("salesPurchaseHistoryId") Long salesPurchaseHistoryId,
			@Param("details") String details,
			@Param("content") String content,
			@Param("totalAmount") Long totalAmount,
			@Param("occurredAt") LocalDate occurredAt
	);


	SalesPurchaseHistoryData findPurchaseHistoryAsRef(
			@Param("purchaseId") Long purchaseId
	);

	void updateHistoryAsDeleted(
			@Param("salesPurchaseHistoryId") Long salesPurchaseHistoryId
	);
}
