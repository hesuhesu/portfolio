package com.hanahearing.insurance.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.domain.enums.InsuranceType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.insurance.controller.req.InsuranceFaxRequest;
import com.hanahearing.insurance.controller.res.FaxFittingOrderStatusResponse;
import com.hanahearing.insurance.mapper.FaxResendLogMapper;
import com.hanahearing.insurance.service.FaxFittingOrderService;
import com.hanahearing.insurance.service.FaxService;
import com.hanahearing.insurance.service.InsuranceDocumentService;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/insurance")
@RequiredArgsConstructor
public class FaxController {

    private final FaxService faxService;
    private final FaxFittingOrderService faxFittingOrderService;
    private final FaxResendLogMapper faxResendLogMapper;
    private final InsuranceDocumentService insuranceDocumentService;

    @PostMapping("/{insuranceId}/franchise/{franchiseId}/fax")
    @Operation(summary = "보험 급여청구 팩스 재전송 (보조기기/장치 모두 지원)")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceId)")
    public ResponseEntity<String> sendFax(
            @RequestBody InsuranceFaxRequest req,
            @PathVariable Integer insuranceId,
            @PathVariable Integer franchiseId,
            @AuthenticationPrincipal User user) throws Exception {

        req.setInsuranceDocumentId(insuranceId);
        req.setFranchiseId(franchiseId);
        String sendKey = "";
        if (req.getInsuranceType() == InsuranceType.ACCESSORY) {
            // ACCESSORY: 단순 팩스 전송
            sendKey = faxService.sendFaxWithLogging(
                "insurance_accessory",
                req.getFileKeys(),
                insuranceId,
                franchiseId,
                user.getName()
            );

        } else { // DEVICE
            // 1. 적합관리 차수 전송 가능 여부 확인
            insuranceDocumentService.validateDeviceFaxTransmission(insuranceId);
            
            // 2. 팩스 전송
            sendKey = faxService.sendFaxWithLogging(
                "insurance_device",
                req.getFileKeys(),
                insuranceId,
                franchiseId,
                user.getName()
            );
            
            // 3. 급여청구서 파일 포함 시 적합관리 차수 업데이트
            boolean hasSuitableManagementClaim = 
                insuranceDocumentService.checkSuitableManagementClaimFile(req.getFileKeys());
            if (hasSuitableManagementClaim) {
                insuranceDocumentService.updateSuitableManagementOrder(insuranceId);
            }
            

        }
        if(sendKey.startsWith("-"))
            throw new CommonException(ExceptionCode.FAX_TRANSIT_ERROR);
        return DefaultRes.build(sendKey);
    }

    @GetMapping("/{insuranceId}/franchise/{franchiseId}/fax")
    @Operation(summary = "팩스 상태 조회")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceId)")
    public ResponseEntity<FaxFittingOrderStatusResponse> getFaxStatus(@RequestParam String sendKey,
                                                                      @PathVariable Integer insuranceId,
                                                                      @AuthenticationPrincipal User user) throws Exception {
        FaxFittingOrderStatusResponse response = faxFittingOrderService.getFaxStatusWithFittingOrder(sendKey);
        return DefaultRes.build(response);
    }

    /**
     * 단순 재전송 이력 조회 (보조기기 ID별)
     */
    /*@GetMapping("/{insuranceId}/fax/resend/history")
    @Operation(summary = "보조기기 팩스 재전송 이력 조회")
    @PreAuthorize("@authValidator.validateAuthInsuranceAccessoryId(#user, #insuranceId)")
    public ResponseEntity<?> getResendHistory(
            @PathVariable Integer insuranceId,
            @AuthenticationPrincipal User user) {
        var history = faxResendLogMapper.findByInsuranceAccessoryId(insuranceId);
        return DefaultRes.build(history);
    }*/
    
    /**
     * 가맹점별 재전송 이력 조회
     */
    /*@GetMapping("/franchise/{franchiseId}/fax/resend/history")
    @Operation(summary = "가맹점별 팩스 재전송 이력 조회")
    @PreAuthorize("@authValidator.validateAuthFranchise(#user, #franchiseId)")
    public ResponseEntity<?> getResendHistoryByFranchise(
            @PathVariable Integer franchiseId,
            @AuthenticationPrincipal User user) {
        var history = faxResendLogMapper.findByFranchiseId(franchiseId);
        return DefaultRes.build(history);
    }*/
    
    /**
     * 가맹점 팩스번호 조회
     */
    @GetMapping("/franchise/{franchiseId}/fax-number")
    @Operation(summary = "가맹점 팩스번호 조회")
    @PreAuthorize("@authValidator.validateFranchiseId(#user, #franchiseId)")
    public ResponseEntity<String> getFranchiseFaxNumber(
            @PathVariable Integer franchiseId,
            @AuthenticationPrincipal User user) {
        String faxNumber = faxService.getFranchiseFaxNumber(franchiseId);
        return DefaultRes.build(faxNumber);
    }
    
    /**
     * 가맹점 팩스번호 수정 (덮어쓰기)
     */
    @PutMapping("/franchise/{franchiseId}/fax-number")
    @Operation(summary = "가맹점 팩스번호 수정")
    @PreAuthorize("@authValidator.validateFranchiseId(#user, #franchiseId)")
    public ResponseEntity<String> updateFranchiseFaxNumber(
            @PathVariable Integer franchiseId,
            @RequestParam String faxNumber,
            @AuthenticationPrincipal User user) {
        faxService.updateFranchiseFaxNumber(franchiseId, faxNumber);
        return DefaultRes.build("팩스번호가 수정되었습니다.");
    }
}