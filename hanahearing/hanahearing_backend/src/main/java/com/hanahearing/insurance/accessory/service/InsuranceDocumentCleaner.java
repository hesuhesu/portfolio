package com.hanahearing.insurance.accessory.service;

import com.hanahearing.domain.InsuranceAuthorization;
import com.hanahearing.domain.InsurancePaymentClaim;
import com.hanahearing.domain.InsuranceStandardContract;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.insurance.accessory.mapper.InsuranceAccessoryMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.function.Consumer;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceDocumentCleaner {

    private final InsuranceAccessoryMapper insuranceAccessoryMapper;

    /**
     * 문서 타입에 따라 파일 정보 null 처리 및 서명 파일 삭제
     */
    @Transactional
    public void clearFileInfo(Long insuranceDocumentId, InsuranceFileType fileType) {
        if (fileType == InsuranceFileType.PAYMENT_CLAIM) {
            clearPaymentClaimFileInfo(insuranceDocumentId);
        } else if (fileType == InsuranceFileType.STANDARD_CONTRACT) {
            clearStandardContractFileInfo(insuranceDocumentId);
        } else if (fileType == InsuranceFileType.AUTHORIZATION) {
            clearAuthorizationFileInfo(insuranceDocumentId);
        } else {
            throw new CommonException(ExceptionCode.INSURANCE_FAULT_FILE_TYPE);
        }
    }

    private void clearPaymentClaimFileInfo(Long insuranceDocumentId) {
        InsurancePaymentClaim paymentClaim = insuranceAccessoryMapper.findPaymentClaimByDocumentId(
            insuranceDocumentId);
        if (paymentClaim == null) {
            throw new CommonException(ExceptionCode.INSURANCE_PAYMENT_CLAIM_NOT_FOUND);
        }

        // 문서 파일 정보 null 처리
        paymentClaim.setFileKey(null);
        paymentClaim.setFileOrgName(null);
        paymentClaim.setFileUrl(null);
        paymentClaim.setFileUpdatedAt(null);

        // 청구인 서명 삭제
        deleteAndClearSign(
            paymentClaim.getForm11SignFileKey(),
            paymentClaim.getForm11SignFileOrgName(),
            paymentClaim.getForm11SignFileUrl(),
            paymentClaim::setForm11SignFileKey,
            paymentClaim::setForm11SignFileOrgName,
            paymentClaim::setForm11SignFileUrl,
            paymentClaim::setForm11SignUpdatedAt);

        // 수급자 서명 삭제
        deleteAndClearSign(
            paymentClaim.getSignFileKey(),
            paymentClaim.getSignFileOrgName(),
            paymentClaim.getSignFileUrl(),
            paymentClaim::setSignFileKey,
            paymentClaim::setSignFileOrgName,
            paymentClaim::setSignFileUrl,
            paymentClaim::setSignUpdatedAt);

        // DB에서 서명 파일 레코드 삭제
        insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId,
            InsuranceFileType.PAYMENT_CLAIM_RECIPIENT_SIGN);
        insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId,
            InsuranceFileType.PAYMENT_CLAIM_CLAIMANT_SIGN);

        insuranceAccessoryMapper.updatePaymentClaim(paymentClaim);
    }

    private void clearStandardContractFileInfo(Long insuranceDocumentId) {
        InsuranceStandardContract standardContract = insuranceAccessoryMapper.findStandardContract(
            insuranceDocumentId);
        if (standardContract == null) {
            throw new CommonException(ExceptionCode.INSURANCE_STANDARD_CONTRACT_NOT_FOUND);
        }

        // 문서 파일 정보 null 처리
        standardContract.setFileKey(null);
        standardContract.setFileOrgName(null);
        standardContract.setFileUrl(null);
        standardContract.setFileUpdatedAt(null);

        // 갑(수급자) 서명 삭제
        deleteAndClearSign(
            standardContract.getForm1SignFileKey(),
            standardContract.getForm1SignFileOrgName(),
            standardContract.getForm1SignFileUrl(),
            standardContract::setForm1SignFileKey,
            standardContract::setForm1SignFileOrgName,
            standardContract::setForm1SignFileUrl,
            standardContract::setForm1SignUpdatedAt);

        // 을(판매자) 서명 삭제
        deleteAndClearSign(
            standardContract.getForm2SignFileKey(),
            standardContract.getForm2SignFileOrgName(),
            standardContract.getForm2SignFileUrl(),
            standardContract::setForm2SignFileKey,
            standardContract::setForm2SignFileOrgName,
            standardContract::setForm2SignFileUrl,
            standardContract::setForm2SignUpdatedAt);

        // 병(대리인) 서명 삭제
        deleteAndClearSign(
            standardContract.getForm3SignFileKey(),
            standardContract.getForm3SignFileOrgName(),
            standardContract.getForm3SignFileUrl(),
            standardContract::setForm3SignFileKey,
            standardContract::setForm3SignFileOrgName,
            standardContract::setForm3SignFileUrl,
            standardContract::setForm3SignUpdatedAt);

        // DB에서 서명 파일 레코드 삭제
        insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId,
            InsuranceFileType.STANDARD_CONTRACT_RECIPIENT_SIGN);
        insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId,
            InsuranceFileType.STANDARD_CONTRACT_SELLER_SIGN);
        insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId,
            InsuranceFileType.STANDARD_CONTRACT_DEPUTY_SIGN);

        insuranceAccessoryMapper.updateStandardContract(standardContract);
    }

    private void clearAuthorizationFileInfo(Long insuranceDocumentId) {
        InsuranceAuthorization authorization = insuranceAccessoryMapper.findAuthorization(
            insuranceDocumentId);
        if (authorization == null) {
            throw new CommonException(ExceptionCode.INSURANCE_AUTHORIZATION_NOT_FOUND);
        }

        // 문서 파일 정보 null 처리
        authorization.setFileKey(null);
        authorization.setFileOrgName(null);
        authorization.setFileUrl(null);
        authorization.setFileUpdatedAt(null);

        // 서명 삭제
        deleteAndClearSign(
            authorization.getSignFileKey(),
            authorization.getSignFileOrgName(),
            authorization.getSignFileUrl(),
            authorization::setSignFileKey,
            authorization::setSignFileOrgName,
            authorization::setSignFileUrl,
            authorization::setSignUpdatedAt);

        // DB에서 서명 파일 레코드 삭제
        insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId,
            InsuranceFileType.AUTHORIZATION_SIGN);

        insuranceAccessoryMapper.updateAuthorization(authorization);
    }

    /**
     * 서명 파일의 물리 삭제 + 엔티티 필드 null 처리 공통 헬퍼
     * 기존 6회 반복되던 8줄 패턴을 단일 메서드로 통합
     */
    private void deleteAndClearSign(
            String fileKey, String fileOrgName, String fileUrl,
            Consumer<String> setKey, Consumer<String> setOrgName,
            Consumer<String> setUrl, Consumer<LocalDateTime> setDate) {
        if (fileKey != null && fileOrgName != null && fileUrl != null) {
            CommonFileManager.deleteFile(fileKey, fileOrgName, fileUrl);
        }
        setKey.accept(null);
        setOrgName.accept(null);
        setUrl.accept(null);
        setDate.accept(null);
    }
}
