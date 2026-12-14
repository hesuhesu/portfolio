package com.hanahearing.insurance.device.mapper;

import com.hanahearing.domain.InsuranceDocument;
import com.hanahearing.domain.InsuranceDeviceAuthorization;
import com.hanahearing.domain.InsuranceDeviceFile;
import com.hanahearing.domain.InsuranceSuitableManagementClaim;
import com.hanahearing.domain.InsuranceSuitableManagementClaimFourth;
import com.hanahearing.domain.InsuranceSuitableManagementClaimSecond;
import com.hanahearing.domain.InsuranceSuitableManagementClaimThird;
import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceDetailRes;
import com.hanahearing.insurance.device.dto.InsuranceDeviceDetailDTO;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDateTime;
import java.util.List;

@Mapper
public interface InsuranceDeviceMapper {
    

    InsuranceDeviceDetailDTO getDetail(@Param("insuranceDocumentId") Long insuranceDocumentId);

    InsuranceDocument findById(@Param("insuranceDocumentId") Long insuranceDocumentId);

    // 파일 관리
    InsuranceDeviceFile findFileByTypeAndDocumentId(
            @Param("insuranceDocumentId") Long insuranceDocumentId,
            @Param("fileType") InsuranceDeviceFileType fileType);

    List<InsuranceDeviceFile> findFilesByTypeAndDocumentId(
            @Param("insuranceDocumentId") Long insuranceDocumentId,
            @Param("fileType") InsuranceDeviceFileType fileType);

    void insertFile(InsuranceDeviceFile file);

    void deleteFileByTypeAndDocumentId(
            @Param("insuranceDocumentId") Long insuranceDocumentId,
            @Param("fileType") InsuranceDeviceFileType fileType);

    void deleteFileByTypeAndFileKey(
            @Param("insuranceDocumentId") Long insuranceDocumentId,
            @Param("fileType") InsuranceDeviceFileType fileType,
            @Param("fileKey") String fileKey);

    // 적합관리급여청구서 연산
    void insertSuitableManagementClaim( InsuranceSuitableManagementClaim claim);

    InsuranceSuitableManagementClaim findSuitableManagementClaimByDocumentId(
            @Param("insuranceDocumentId") Long insuranceDocumentId);

    int updateSuitableManagementClaim( InsuranceSuitableManagementClaim claim);

    // 적합관리급여청구서 2차 연산
    void insertSuitableManagementClaimSecond( InsuranceSuitableManagementClaimSecond claim);

    InsuranceSuitableManagementClaimSecond findSuitableManagementClaimSecondByDocumentId(
        @Param("insuranceDocumentId") Long insuranceDocumentId);

    int updateSuitableManagementClaimSecond( InsuranceSuitableManagementClaimSecond claim);

    // 적합관리급여청구서 3차 연산
    void insertSuitableManagementClaimThird( InsuranceSuitableManagementClaimThird claim);

    InsuranceSuitableManagementClaimThird findSuitableManagementClaimThirdByDocumentId(
        @Param("insuranceDocumentId") Long insuranceDocumentId);

    int updateSuitableManagementClaimThird( InsuranceSuitableManagementClaimThird claim);

    // 적합관리급여청구서 4차 연산
    void insertSuitableManagementClaimFourth( InsuranceSuitableManagementClaimFourth claim);

    InsuranceSuitableManagementClaimFourth findSuitableManagementClaimFourthByDocumentId(
        @Param("insuranceDocumentId") Long insuranceDocumentId);

    int updateSuitableManagementClaimFourth( InsuranceSuitableManagementClaimFourth claim);

    // 적합관리급여청구서 삭제
    void deleteSuitableManagementClaimByDocumentId(@Param("insuranceDocumentId") Long insuranceDocumentId);
    void deleteSuitableManagementClaimSecondByDocumentId(@Param("insuranceDocumentId") Long insuranceDocumentId);
    void deleteSuitableManagementClaimThirdByDocumentId(@Param("insuranceDocumentId") Long insuranceDocumentId);
    void deleteSuitableManagementClaimFourthByDocumentId(@Param("insuranceDocumentId") Long insuranceDocumentId);

    // 위임장 삭제
    void deleteAuthorizationByDocumentId(@Param("insuranceDocumentId") Long insuranceDocumentId);

    // 팩스 전송 일자
    List<LocalDateTime> getFaxTransmissionDates(@Param("saleId") Long saleId);

    // 위임장 관리
    void insertAuthorization(InsuranceDeviceAuthorization authorization);
    
    InsuranceDeviceAuthorization findAuthorization(@Param("insuranceDocumentId") Long insuranceDocumentId);
    
    int updateAuthorization(InsuranceDeviceAuthorization authorization);
}
