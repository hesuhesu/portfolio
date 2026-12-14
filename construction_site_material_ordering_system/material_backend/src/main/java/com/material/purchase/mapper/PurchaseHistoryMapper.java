package com.material.purchase.mapper;

import com.material.purchase.dto.InsertPurchaseRequestHistoryData;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface PurchaseHistoryMapper {
    void insertPurchaseHistory(InsertPurchaseRequestHistoryData insertPurchaseRequestHistoryData);
    void insertBatchPurchaseHistory(@Param("purchaseRequestList") List<InsertPurchaseRequestHistoryData> insertPurchaseRequestHistoryDataList);
}
