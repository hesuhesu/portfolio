package com.hanahearing.insurance.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.User;
import com.hanahearing.insurance.controller.req.InsuranceDocumentCreateReq;
import com.hanahearing.insurance.controller.req.InsuranceDocumentDeleteReq;
import com.hanahearing.insurance.controller.req.InsuranceDocumentSearchReq;
import com.hanahearing.insurance.controller.req.InsuranceDocumentUpdateReq;
import com.hanahearing.insurance.controller.res.CustomerPurchasedProductResponse;
import com.hanahearing.insurance.controller.res.InsuranceDocumentSearchRes;
import com.hanahearing.insurance.service.FittingOrderManagementService;
import com.hanahearing.insurance.service.InsuranceDocumentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 적합차수 통합 관리 Controller
 */
@RestController
@RequestMapping("/api/insurance/fitting-order-management")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "적합차수 통합 관리", description = "적합차수 1-4차 통합 관리 API")
public class FittingOrderManagementController {
    
    private final FittingOrderManagementService fittingOrderManagementService;
    private final InsuranceDocumentService insuranceDocumentService;
    
    /**
     * 보험서류 목록 검색
     */
    @PostMapping("/insurance-documents/search")
    @Operation(summary = "보험서류 목록 검색", description = "가맹점ID와 판매일자로 보험서류 검색 (페이지네이션)")
    @PreAuthorize("@authValidator.validateFranchiseId(#user, #searchRequest.franchiseId.intValue())")
    public ResponseEntity<InsuranceDocumentSearchRes> searchInsuranceDocuments(
            @Valid @RequestBody InsuranceDocumentSearchReq searchRequest,
            @AuthenticationPrincipal User user) {
        InsuranceDocumentSearchRes result = 
            insuranceDocumentService.searchInsuranceDocuments(searchRequest);
            
        return DefaultRes.build(result);
    }
    
    /**
     * 보험서류 생성
     */
    @PostMapping("/insurance-documents")
    @Operation(summary = "보험서류 생성", description = "새로운 보험서류 생성")
    @PreAuthorize("@authValidator.validateFranchiseId(#user, #createRequest.franchiseId)")
    public ResponseEntity<?> createInsuranceDocument(
            @Valid @RequestBody InsuranceDocumentCreateReq createRequest,
            @AuthenticationPrincipal User user) {
        Long documentId = insuranceDocumentService.createInsuranceDocument(createRequest);
        return DefaultRes.build(documentId);
    }
    
    /**
     * 보험서류 리스트 수정
     */
    @PutMapping("/insurance-documents")
    @Operation(summary = "보험서류 리스트 수정", description = "선택된 보험서류들을 개별적으로 수정")
    @PreAuthorize("@authValidator.validateFranchiseIds(#user, #updateRequests.![franchiseId.intValue()])")
    public ResponseEntity<?> updateInsuranceDocuments(
            @Valid @RequestBody List<InsuranceDocumentUpdateReq> updateRequests,
            @AuthenticationPrincipal User user) {
        
        int updatedCount = insuranceDocumentService.updateInsuranceDocuments(updateRequests);
        return DefaultRes.build(updatedCount);
    }

    /**
     * 보험서류 다중 삭제 (소프트 삭제)
     */
    @DeleteMapping("/insurance-documents")
    @Operation(summary = "보험서류 다중 삭제", description = "여러 보험서류를 한번에 소프트 삭제 처리")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentIds(#user, #deleteReq.list)")
    public ResponseEntity<?> deleteInsuranceDocuments(
            @Valid @RequestBody InsuranceDocumentDeleteReq deleteReq,
            @AuthenticationPrincipal User user) {

        int deletedCount = insuranceDocumentService.deleteInsuranceDocuments(deleteReq.getList());
        return DefaultRes.build(deletedCount);
    }
    
    /**
     * 고객 구매 제품 목록 조회
     */
    @GetMapping("/customer/{customerId}/purchased-products")
    @Operation(summary = "고객 구매 제품 목록 조회", 
              description = "특정 고객이 구매한 제품 목록 조회 (셀렉트 옵션용)")
    @PreAuthorize("@authValidator.validateAuthCustomerId(#user, #customerId)")
    public ResponseEntity<List<CustomerPurchasedProductResponse>> getCustomerPurchasedProducts(
            @PathVariable Long customerId,
            @AuthenticationPrincipal User user) {
        
        List<CustomerPurchasedProductResponse> products =
            fittingOrderManagementService.getCustomerPurchasedProducts(customerId);
            
        return DefaultRes.build(products);
    }
}