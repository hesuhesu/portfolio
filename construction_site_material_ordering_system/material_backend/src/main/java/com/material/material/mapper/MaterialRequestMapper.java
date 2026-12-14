package com.material.material.mapper;

import com.material.dashboard.dto.MaterialRequestStatsData;
import com.material.dashboard.dto.TotalMaterialRequestData;
import com.material.dashboard.dto.TotalMaterialRequestPaymentAmountData;
import com.material.dashboard.dto.res.OverlapRequestRes;
import com.material.material.dto.SourceRaw;
import com.material.material.dto.UpdateCategory;
import com.material.material.dto.req.*;
import com.material.material.dto.res.*;
import com.material.user.auth.dto.res.LoginRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface MaterialRequestMapper {
    List<GetMaterialRequestRes> getMaterialRequestList(@Param("req")GetMaterialRequestReq req, @Param("siteList") List<Long> siteIds);
    GetMaterialRequestTotalPriceRes getMaterialRequestTotalPrice(@Param("siteList") List<Long> siteIds);
    List<GetMaterialRequestHistoryRes> getMaterialRequestHistory(Long id);
    GetMaterialRequestDetailRes getMaterialRequestDetail(Long id);
    Long getQuantity(Long id);
    void updateQuantity(@Param("id") Long id, @Param("quantity")Long quantity);
    void updateStatus(Long id, @Param("req") UpdateMaterialRequestStatusReq req);
    void bulkUpdateStatus(@Param("requestIdList") List<Long> requestId, @Param("status") String status);
    void updateMaterialRequest(@Param("req") PatchMaterialRequestReq req, Long id);
    void updateMaterialId(@Param("req") ChangeMaterialReq changeMaterialReq, Long id, @Param("user") LoginRes user);
    void insertMaterialRequestList(@Param("req")RequestMaterialListReq req, @Param("user") LoginRes user);
    List<GetMaterialRequestRes> getDownloadMaterialRequestDataList(@Param("req") GetDownloadMaterialRequestDataReq getDownloadPurchaseRequestDataReq, @Param("siteList") List<Long> siteIds);
    MaterialRequestStatsData getMaterialStats(Long siteId, LocalDateTime todayStart);
    TotalMaterialRequestData getTotalMaterialRequest(LocalDateTime yesterdayStart, LocalDateTime todayStart, Long siteId);
    TotalMaterialRequestPaymentAmountData getTotalMaterialRequestPaymentAmount(LocalDateTime yesterdayStart, LocalDateTime todayStart, Long siteId);
    OverlapRequestRes getOverlapRequestOverview(Long siteId, LocalDateTime yesterdayStart, LocalDateTime todayStart);
    Long getMaterialSiteId(Long materialRequestId);
    List<GetMaterialRequestRes> searchMaterialRequest(@Param("siteList") List<Long> siteIds, @Param("req") SearchMaterialRequestReq req);
    Integer getMaterialRequestCount(@Param("req") GetMaterialRequestReq getMaterialRequestReq, @Param("siteList") List<Long> siteIds);
    Integer getSearchMaterialRequestCount(@Param("req") SearchMaterialRequestReq req, @Param("siteList") List<Long> siteIds);
    void syncMaterial(Long id, String category1, String category2, String category3);

    List<SourceRaw> selectAll();

    void updateCategory(@Param("uc") UpdateCategory uc);
    void updateCategoryWhenProductIsNotNull();
    List<Long> selectStatusRequest(Long materialId, String status, String previousStatus);

    void syncLastHistoryDateAfterUpdate(Long id);

    void syncLastHistoryDateBeforeUpdate(Long id);
}
