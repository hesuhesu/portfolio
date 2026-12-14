package com.hanahearing.insurance.service;

import com.hanahearing.domain.FaxResendLog;
import com.hanahearing.domain.InsuranceDocument;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.insurance.accessory.mapper.InsuranceAccessoryMapper;
import com.hanahearing.domain.FaxFittingOrderLog;
import com.hanahearing.insurance.controller.res.FaxFittingOrderStatusResponse;
import com.hanahearing.insurance.mapper.FaxFittingOrderMapper;
import com.hanahearing.insurance.mapper.FaxResendLogMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 팩스 적합차수 관리 서비스 (보존된 메소드들만)
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class FaxFittingOrderService {

    private final FaxService faxService;
    private final FaxFittingOrderMapper faxFittingOrderMapper;
    private final FaxResendLogMapper faxResendLogMapper;
    private final InsuranceAccessoryMapper insuranceAccessoryMapper;
    
    /**
     * 팩스 상태 조회
     * getFaxStatus()에서 바로빌 상태 조회 및 fax_resend_log 갱신 후,
     * fax_fitting_order_log 있으면 사용, 없으면 fax_resend_log 기준으로 응답 반환.
     * 분할 전송 응답은 sendKey가 구분자로 이어져 있으며, 모든 묶음이 끝난 뒤에만 완료로 본다.
     */
    public FaxFittingOrderStatusResponse getFaxStatusWithFittingOrder(String sendKey) {
        List<String> sendKeys = FaxService.splitFaxSendKeys(sendKey);
        // 한 묶음이라도 실패면 그 예외를 그대로 던지고, 전송 중이면 완료로 보지 않는다.
        if (sendKeys.size() > 1) {
            CommonException failure = null;
            CommonException sending = null;
            for (String key : sendKeys) {
                try {
                    faxService.getFaxStatus(key);
                } catch (CommonException e) {
                    // 전송 중은 모으고, 실패는 나머지 묶음 로그를 갱신한 뒤 기존 예외로 알린다.
                    if (ExceptionCode.FAX_SENDING.getCode().equals(e.getCode())) {
                        if (sending == null) {
                            sending = e;
                        }
                        continue;
                    }
                    if (failure == null) {
                        failure = e;
                    }
                }
            }
            if (failure != null) {
                throw failure;
            }
            if (sending != null) {
                throw sending;
            }
            return buildFaxStatusResponse(sendKeys.get(0));
        }

        faxService.getFaxStatus(sendKey);
        return buildFaxStatusResponse(sendKey);
    }

    /** 바로빌 조회가 끝난 sendKey 하나로 상태 응답을 만든다. */
    private FaxFittingOrderStatusResponse buildFaxStatusResponse(String sendKey) {
        FaxFittingOrderLog fittingOrderLog = faxFittingOrderMapper.findBySendKey(sendKey);
        if (fittingOrderLog != null) {
            return FaxFittingOrderStatusResponse.builder()
                .sendKey(sendKey)
                .fittingOrder(fittingOrderLog.getFittingOrder())
                .status(fittingOrderLog.getStatus())
                .transmittedAt(fittingOrderLog.getTransmittedAt())
                .build();
        }

        FaxResendLog resendLog = faxResendLogMapper.findBySendKey(sendKey);
        if (resendLog == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_FAX_LOG);
        }
        return FaxFittingOrderStatusResponse.builder()
            .sendKey(sendKey)
            .fittingOrder(null)
            .status(resendLog.getStatus())
            .transmittedAt(resendLog.getTransmittedAt())
            .build();
    }
    
    /**
     * 판매별 적합차수 이력 조회
     */
    public List<FaxFittingOrderLog> getFittingOrderHistory(Long saleId) {
        return faxFittingOrderMapper.findBySaleId(saleId);
    }
    
    /**
     * 보험ID로 이력 조회 (기존 메서드 - deprecated 예정)
     * @deprecated 새로운 기능으로 교체 예정
     */
    @Deprecated
    public List<FaxFittingOrderLog> getFittingOrderHistoryByInsuranceId(Integer insuranceDocumentId) {
        InsuranceDocument insurance = insuranceAccessoryMapper.findById(insuranceDocumentId.longValue());
        if (insurance == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_INSURANCE_ACCESSORY);
        }
        return getFittingOrderHistory(insurance.getSaleId());
    }
}