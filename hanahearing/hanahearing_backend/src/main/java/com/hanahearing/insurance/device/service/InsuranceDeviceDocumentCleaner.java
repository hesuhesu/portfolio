package com.hanahearing.insurance.device.service;

import com.hanahearing.domain.*;
import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.insurance.device.mapper.InsuranceDeviceMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceDeviceDocumentCleaner {

    private final InsuranceDeviceMapper insuranceDeviceMapper;

    /**
     * 문서 파일 삭제 시, file_* 컬럼 데이터 null 처리
     * 기존 버그 수정: 1차만 처리하던 것을 2~4차도 지원하도록 개선
     */
    @Transactional
    public void clearFileInfo(Long insuranceDocumentId, InsuranceDeviceFileType fileType) {
        switch (fileType) {
            case SUITABLE_MANAGEMENT_CLAIM:
                clearClaimFileInfo(insuranceDocumentId, 1);
                break;
            case SUITABLE_MANAGEMENT_CLAIM_SECOND:
                clearClaimFileInfo(insuranceDocumentId, 2);
                break;
            case SUITABLE_MANAGEMENT_CLAIM_THIRD:
                clearClaimFileInfo(insuranceDocumentId, 3);
                break;
            case SUITABLE_MANAGEMENT_CLAIM_FOURTH:
                clearClaimFileInfo(insuranceDocumentId, 4);
                break;
            case AUTHORIZATION:
                clearAuthorizationFileInfo(insuranceDocumentId);
                break;
            default:
                throw new CommonException(ExceptionCode.INSURANCE_FAULT_FILE_TYPE);
        }
    }

    /**
     * 1~4차 적합관리급여청구서 file_* 컬럼 null 처리
     */
    private void clearClaimFileInfo(Long insuranceDocumentId, int degree) {
        InsuranceSuitableManagementClaimBase claim = findClaimByDegree(insuranceDocumentId, degree);
        if (claim == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        claim.setFileKey(null);
        claim.setFileOrgName(null);
        claim.setFileUrl(null);
        claim.setFileUpdatedAt(null);

        updateClaimByDegree(claim, degree);
    }

    /**
     * 위임장 서명파일 null 처리
     */
    private void clearAuthorizationFileInfo(Long insuranceDocumentId) {
        InsuranceDeviceAuthorization authorization = insuranceDeviceMapper.findAuthorization(insuranceDocumentId);
        if (authorization == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }

        authorization.setSignFileKey(null);
        authorization.setSignFileOrgName(null);
        authorization.setSignFileUrl(null);
        authorization.setSignUpdatedAt(null);
        insuranceDeviceMapper.updateAuthorization(authorization);
    }

    private InsuranceSuitableManagementClaimBase findClaimByDegree(Long insuranceDocumentId, int degree) {
        return switch (degree) {
            case 1 -> insuranceDeviceMapper.findSuitableManagementClaimByDocumentId(insuranceDocumentId);
            case 2 -> insuranceDeviceMapper.findSuitableManagementClaimSecondByDocumentId(insuranceDocumentId);
            case 3 -> insuranceDeviceMapper.findSuitableManagementClaimThirdByDocumentId(insuranceDocumentId);
            case 4 -> insuranceDeviceMapper.findSuitableManagementClaimFourthByDocumentId(insuranceDocumentId);
            default -> throw new CommonException(ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FAULT_DEGREE);
        };
    }

    private void updateClaimByDegree(InsuranceSuitableManagementClaimBase claim, int degree) {
        int result = switch (degree) {
            case 1 -> insuranceDeviceMapper.updateSuitableManagementClaim(
                (InsuranceSuitableManagementClaim) claim);
            case 2 -> insuranceDeviceMapper.updateSuitableManagementClaimSecond(
                (InsuranceSuitableManagementClaimSecond) claim);
            case 3 -> insuranceDeviceMapper.updateSuitableManagementClaimThird(
                (InsuranceSuitableManagementClaimThird) claim);
            case 4 -> insuranceDeviceMapper.updateSuitableManagementClaimFourth(
                (InsuranceSuitableManagementClaimFourth) claim);
            default -> throw new CommonException(ExceptionCode.INSURANCE_SUITABLE_MANAGEMENT_CLAIM_FAULT_DEGREE);
        };
        if (result < 1) {
            throw new CommonException(ExceptionCode.NOT_FOUND_ENTITY);
        }
    }
}
