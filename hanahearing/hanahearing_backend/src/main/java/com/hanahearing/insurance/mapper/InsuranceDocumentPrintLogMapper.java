package com.hanahearing.insurance.mapper;

import com.hanahearing.domain.InsuranceDocumentPrintLog;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

/**
 * 보험 문서 출력 이력 Mapper
 */
@Mapper
public interface InsuranceDocumentPrintLogMapper {
    
    /**
     * 출력 이력 저장 또는 업데이트 (UPSERT)
     * 동일한 보험ID + 문서타입이 있으면 업데이트, 없으면 신규 생성
     */
    void upsertPrintLog(InsuranceDocumentPrintLog log);
    
    /**
     * 특정 보험의 문서별 최신 출력일 조회
     */
    InsuranceDocumentPrintLog findLatestByInsuranceAndType(
        @Param("insuranceDocumentId") Integer insuranceDocumentId,
        @Param("documentType") String documentType
    );
    
    /**
     * 특정 보험의 모든 문서 출력 이력 조회
     */
    List<InsuranceDocumentPrintLog> findAllByInsuranceId(
        @Param("insuranceDocumentId") Integer insuranceDocumentId
    );
    
    /**
     * 표준계약서 최신 출력일 조회
     */
    LocalDateTime getStandardContractPrintDate(
        @Param("insuranceDocumentId") Integer insuranceDocumentId
    );
    
    /**
     * 지급청구서 최신 출력일 조회
     */
    LocalDateTime getPaymentClaimPrintDate(
        @Param("insuranceDocumentId") Integer insuranceDocumentId
    );
}