package com.material.material.mapper;

import com.material.common.PaginationReq;
import com.material.dashboard.dto.res.OverPaymentOverviewRes;
import com.material.dashboard.dto.res.OverPaymentPerCategoryRes;
import com.material.dashboard.dto.res.TotalMaterialDataPriceRes;
import com.material.dashboard.dto.res.YearlyMaterialOverviewRes;
import com.material.material.dto.*;
import com.material.material.dto.req.GetCategoryListReq;
import com.material.material.dto.req.SearchMaterialDataCategoryReq;
import com.material.material.dto.req.SearchMaterialDataReq;
import com.material.material.dto.req.UpdateMaterialDataReq;
import com.material.material.dto.res.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface MaterialMapper {
    List<GetMaterialDataRes> getListMaterialData(@Param("page") PaginationReq paginationReq, @Param("siteList") List<Long> siteList);
    List<GetMaterialDataExcelRes> getListMaterialDataExcelRes(@Param("siteList") List<Long> siteList);
    Boolean isOverlapData(@Param("product") String product, @Param("siteId") Long id, @Param("exceptPK") Long exceptPK);
    Boolean existsByCategoryHash(@Param("categoryHash") byte[] categoryHash, @Param("siteId") Long siteId, @Param("exceptPK") Long exceptPK);
    Boolean existsByCategoryNorm(
            @Param("category1Norm") String category1Norm,
            @Param("category2Norm") String category2Norm,
            @Param("category3Norm") String category3Norm,
            @Param("siteId") Long siteId,
            @Param("exceptPK") Long exceptPK
    );
    void insertBatchMaterial(@Param("materialDtoList") List<UploadMaterialDataDto> uploadMaterialDataDtoList, @Param("siteId") Long id, @Param("uid") String uid);
    Long getMaterialIdByProduct(@Param("product") String product, @Param("siteId") Long siteId);
    void updateMaterialFromUpload(@Param("item") UploadMaterialDataDto item, @Param("siteId") Long siteId, @Param("uid") String uid);
    Long getMaterialIdByCategoryHash(@Param("categoryHash") byte[] categoryHash, @Param("siteId") Long siteId);
    Long getMaterialIdByRawCategory(
            @Param("category1") String category1,
            @Param("category2") String category2,
            @Param("category3") String category3,
            @Param("siteId") Long siteId
    );
    /** 정규 카테고리1·2·3 일치 품목 (현장당 1행) */
    Long getMaterialIdByCategoryNorm(
            @Param("category1Norm") String category1Norm,
            @Param("category2Norm") String category2Norm,
            @Param("category3Norm") String category3Norm,
            @Param("siteId") Long siteId
    );
    GetMaterialDataRes getMaterialDateDetail(Long id);
    void updateMaterialData(@Param("req") UpdateMaterialDataReq req, @Param("updater") String updaterId, @Param("siteId") Long siteId);
    List<GetCategoryListRes> getCategoryList(@Param("req") GetCategoryListReq req, @Param("data") PreprocessingSearchMaterialData data, @Param("siteId") Long siteId);
    List<SearchMaterialDataRes> searchMaterialData(@Param("req") PreprocessingSearchMaterialData req, @Param("siteId") Long siteId);
    void insertNewMaterialData(@Param("req") InsertNewMaterialData newMaterialData, Long siteId, String uid);
    List<YearlyMaterialOverviewRes> getYearlyMaterialStats(@Param("yearStart") LocalDate yearStart, @Param("yearEnd") LocalDate yearEnd, @Param("siteId") Long siteId);
    TotalMaterialDataPriceRes getTotalMaterialDataPrice(Long siteId, LocalDateTime yesterdayStart, LocalDateTime todayStart);
    List<OverPaymentOverviewRes> getOverPaymentOverview(Long siteId, LocalDateTime yesterdayStart, LocalDateTime todayStart);
    List<OverPaymentPerCategoryRes> getOverPaymentPerCategory(Long siteId, LocalDateTime todayStart, LocalDateTime yesterdayStart);
    Long getSiteId(Long materialId);
    Long getSupplyTypeId(Long materialId);
    List<GetMaterialDataLatestUpdateHistoryRes> getMaterialDataLatestUpdateHistory(Long siteId);
    List<SourceRaw> selectAll();
    List<SourceRaw> selectAllWithoutCategoryHash();
    void updateCategoryNorm(@Param("item") MaterialCategoryMeta item, @Param("materialId") Long materialId);
    void updateProductCol(@Param("it") UpdateItem it);
    List<SearchCategoryRes> selectCategory(@Param("req")SearchMaterialDataCategoryReq req, Long siteId);
    List<SearchMaterialDataRes> searchWithProduct(
            @Param("req") SearchMaterialDataReq req,
            @Param("category1") String category1,
            @Param("category2") String category2,
            @Param("category3") String category3,
            @Param("siteId") Long siteId
    );
    GetMaterialDataRes getMaterialDataDetail(Long materialId, Long siteId);

    void updateCategory(@Param("uc") UpdateCategory uc);
}
