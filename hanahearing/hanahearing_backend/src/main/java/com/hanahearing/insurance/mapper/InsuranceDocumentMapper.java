package com.hanahearing.insurance.mapper;

import com.hanahearing.insurance.controller.req.InsuranceDocumentUpdateReq;
import com.hanahearing.insurance.controller.res.CustomerPurchasedProductResponse;
import com.hanahearing.insurance.dto.InsuranceDocumentDTO;
import com.hanahearing.domain.InsuranceDocument;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDate;
import java.util.List;


/**
 * 보험서류 매퍼 인터페이스
 */
@Mapper
public interface InsuranceDocumentMapper {
    
    /**
     * 보험서류 목록 검색
     */
    List<InsuranceDocumentDTO> searchInsuranceDocuments(
            @Param("franchiseId") Integer franchiseId,
            @Param("manufacturerId") Integer manufacturerId,
            @Param("productId") Integer productId,
            @Param("status") Integer status,
            @Param("startDt") LocalDate startDt,
            @Param("endDt") LocalDate endDt,
            @Param("limit") int limit,
            @Param("offset") int offset,
            @Param("orderBy") String orderBy
    );
    
    /**
     * 보험서류 목록 개수 조회
     */
    int searchInsuranceDocumentsCount(
            @Param("franchiseId") Integer franchiseId,
            @Param("manufacturerId") Integer manufacturerId,
            @Param("productId") Integer productId,
            @Param("status") Integer status,
            @Param("startDt") LocalDate startDt,
            @Param("endDt") LocalDate endDt
    );
    
    /**
     * 보험서류 생성
     */
    void insertInsuranceDocument(InsuranceDocument document);
    
    /**
     * 보험서류 개별 수정
     */
    int updateInsuranceDocument(InsuranceDocumentUpdateReq req);

    /**
     * 보험서류 소프트 삭제
     */
    int softDeleteInsuranceDocument(@Param("insuranceDocumentId") Long insuranceDocumentId);
    
    /**
     * 보험서류 다중 소프트 삭제
     */
    int softDeleteInsuranceDocuments(@Param("insuranceDocumentIds") List<Long> insuranceDocumentIds);
    
    /**
     * ID로 보험 문서 조회
     */
    InsuranceDocument findById(@Param("insuranceDocumentId") Long insuranceDocumentId);
    
    /**
     * 보험 문서 ID로 판매일 조회
     */
    LocalDate getSaleDateByInsuranceId(@Param("insuranceId") Integer insuranceId);
    
    /**
     * 1차 적합관리 제출일 업데이트
     */
    void updateSubmitDt1(@Param("insuranceId") Integer insuranceId, @Param("submitDate") LocalDate submitDate);
    
    /**
     * 2차 적합관리 제출일 업데이트
     */
    void updateSubmitDt2(@Param("insuranceId") Integer insuranceId, @Param("submitDate") LocalDate submitDate);
    
    /**
     * 3차 적합관리 제출일 업데이트
     */
    void updateSubmitDt3(@Param("insuranceId") Integer insuranceId, @Param("submitDate") LocalDate submitDate);
    
    /**
     * 4차 적합관리 제출일 업데이트
     */
    void updateSubmitDt4(@Param("insuranceId") Integer insuranceId, @Param("submitDate") LocalDate submitDate);
    
    /**
     * 고객 구매 제품 목록 조회
     */
    List<CustomerPurchasedProductResponse> selectCustomerPurchasedProducts(
            @Param("customerId") Long customerId
    );
}