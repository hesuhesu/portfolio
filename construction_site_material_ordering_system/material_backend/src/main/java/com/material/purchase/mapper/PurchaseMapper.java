package com.material.purchase.mapper;

import com.material.dashboard.dto.PurchaseRequestStatsData;
import com.material.dashboard.dto.TotalPurchaseRequestData;
import com.material.dashboard.dto.TotalPurchaseRequestPaymentAmountData;
import com.material.dashboard.dto.res.OverlapRequestRes;
import com.material.material.dto.SourceRaw;
import com.material.material.dto.UpdateCategory;
import com.material.purchase.dto.req.*;
import com.material.purchase.dto.res.*;
import com.material.user.auth.dto.res.LoginRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface PurchaseMapper {
    List<GetPurchaseRequestDataRes> getPurchaseRequestList(@Param("req") GetPurchaseRequestDataReq getPurchaseRequestDataReq, @Param("siteList") List<Long> siteList);
    GetOrderedMaterialTotalPriceRes getOrderedMaterialTotalPrice(@Param("siteList") List<Long> siteList);
    List<GetPurchaseRequestDataRes> getDownloadPurchaseRequestDataList(@Param("req")GetDownloadPurchaseRequestDataReq getDownloadPurchaseRequestDataReq, @Param("siteList") List<Long> siteList);
    List<GetPurchaseRequestHistoryRes> getPurchaseRequestHistory(Long id);
    GetPurchaseRequestDetailRes getPurchaseRequestDetail(Long id);
    Long getQuantity(Long id);
    void insertPurchaseRequestList(@Param("req") PurchaseRequestListReq req, @Param("user") LoginRes user);
    void updateStatus(@Param("id") Long id, @Param("req") UpdatePurchaseStatusReq req, @Param("uid") String uid);
    Long getStatus(Long id);
    void updatePurchaseRequest(@Param("req") PatchPurchaseReq req, Long id);
    void updateMaterialId(@Param("req") ChangePurchaseMaterialReq changePurchaseMaterialReq, Long id, @Param("user") LoginRes user);
    void updateQuantity(Long id, @Param("req") UpdatePurchaseStatusReq req);
    void updateDueDate(Long id, @Param("req") UpdatePurchaseStatusReq req);
    PurchaseRequestStatsData getPurchaseStats(Long siteId, LocalDateTime todayStart);
    TotalPurchaseRequestData getTotalPurchaseRequest(LocalDateTime yesterdayStart, LocalDateTime todayStart, Long siteId);
    TotalPurchaseRequestPaymentAmountData getTotalPurchaseRequestPaymentAmount(LocalDateTime yesterdayStart, LocalDateTime todayStart, Long siteId);
    Long getMaterialSiteId(Long purchaseRequestId);
    void bulkUpdateStatus(@Param("requestIdList") List<Long> purchaseRequestIdList, @Param("status") String status);
    List<GetPurchaseRequestDataRes> searchPurchaseRequest(@Param("siteList") List<Long> ids, @Param("req") SearchPurchaseRequestReq req);
    Integer getPurchaseRequestListCount(@Param("req") GetPurchaseRequestDataReq getPurchaseRequestDataReq, @Param("siteList") List<Long> siteIds);
    Integer getSearchPurchaseRequestCount(@Param("siteList") List<Long> ids, @Param("req") SearchPurchaseRequestReq req);
    OverlapRequestRes getOverlapRequestOverview(Long siteId, LocalDateTime yesterdayStart, LocalDateTime todayStart);
    void syncMaterial(Long id, String category1, String category2, String category3);

    List<SourceRaw> selectAll();

    void updateCategory(@Param("uc") UpdateCategory uc);

    void updateCategoryWhenProductIsNotNull();

    List<Long> selectStatusRequest(Long materialId, String status, String previousStatus);

    void syncLastHistoryDateAfterUpdate(Long id);

    void syncLastHistoryDateBeforeUpdate(Long id);
}
