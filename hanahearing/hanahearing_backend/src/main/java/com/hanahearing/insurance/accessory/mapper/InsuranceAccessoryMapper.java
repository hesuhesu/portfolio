package com.hanahearing.insurance.accessory.mapper;

import com.hanahearing.domain.*;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.insurance.accessory.controller.res.InsuranceAccessoryDetailRes;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface InsuranceAccessoryMapper {
    InsuranceAccessoryDetailRes getDetail(Long insuranceDocumentId);

    // 파일 관련 메소드 추가
    void insertFile(InsuranceAccessoryFile file);
    void deleteFileByTypeAndDocumentId(@Param("insuranceDocumentId") Long insuranceDocumentId,
                                       @Param("fileType") InsuranceFileType fileType);
    void deleteFileByTypeAndFileKey(@Param("insuranceDocumentId") Long insuranceDocumentId,
                                    @Param("fileType") InsuranceFileType fileType,
                                    @Param("fileKey") String fileKey);
    InsuranceAccessoryFile findFileByTypeAndDocumentId(@Param("insuranceDocumentId") Long insuranceDocumentId,
                                                       @Param("fileType") InsuranceFileType fileType);
    List<InsuranceAccessoryFile> findFilesByTypeAndDocumentId(
            @Param("insuranceDocumentId") Long insuranceDocumentId,
            @Param("fileType") InsuranceFileType fileType);

    // 급여지급청구서 관련 메소드 추가
    InsuranceDocument findById(Long insuranceDocumentId);
    InsurancePaymentClaim findPaymentClaimByDocumentId(Long insuranceDocumentId);
    int updatePaymentClaim(InsurancePaymentClaim paymentClaim);
    void insertPaymentClaim(InsurancePaymentClaim paymentClaim);
    int deletePaymentClaim(Long insuranceDocumentId);
    
    // 표준계약서 관련 메소드 추가
    void insertStandardContract(InsuranceStandardContract standardContract);
    InsuranceStandardContract findStandardContract(Long insuranceDocumentId);
    int updateStandardContract(InsuranceStandardContract standardContract);
    int deleteStandardContract(Long insuranceDocumentId);
    
    // 위임장 관련 메소드 추가
    void insertAuthorization(InsuranceAuthorization authorization);
    InsuranceAuthorization findAuthorization(Long insuranceDocumentId);
    int updateAuthorization(InsuranceAuthorization authorization);
    int deleteAuthorization(Long insuranceDocumentId);
}