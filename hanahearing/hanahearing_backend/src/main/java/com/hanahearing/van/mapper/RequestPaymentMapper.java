package com.hanahearing.van.mapper;

import com.hanahearing.van.dto.model.InsertSalesPurchaseHistoryData;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface RequestPaymentMapper {

	Long insertSalesPurchaseHistory(InsertSalesPurchaseHistoryData req);

	void deleteSaleHistory(Long salesPurchaseHistoryId, Boolean isCancelSkipVan);

	void insertCancelSaleHistory(Long salesPurchaseHistoryId, Integer type, Boolean isCancelSkipVan
			, Integer userId);

	List<Map<String, Object>> findHistoryByRef(@Param("refTableName") String refTableName,
			@Param("refTablePk") Long refTablePk);

	void updateHistoryContent(@Param("salesPurchaseHistoryId") Long salesPurchaseHistoryId,
			@Param("content") String content);
}
