package com.hanahearing.insurance.service;

import com.hanahearing.insurance.controller.res.CustomerPurchasedProductResponse;
import com.hanahearing.insurance.mapper.InsuranceDocumentMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 적합차수 통합 관리 서비스
 */
@Service
@Transactional
@RequiredArgsConstructor
@Slf4j
public class FittingOrderManagementService {
    
    private final InsuranceDocumentMapper insuranceDocumentMapper;
    
    /**
     * 고객 구매 제품 목록 조회
     * 셀렉트 옵션에 사용할 특정 고객이 구매한 물품 목록
     * 
     * @param customerId 고객 ID
     * @return 구매한 제품 목록 (제품ID, 제품명, 금액)
     */
    @Transactional(readOnly = true)
    public List<CustomerPurchasedProductResponse> getCustomerPurchasedProducts(Long customerId) {
        log.debug("Fetching purchased products for customer ID: {}", customerId);
        
        List<CustomerPurchasedProductResponse> products = insuranceDocumentMapper.selectCustomerPurchasedProducts(customerId);
        
        log.debug("Found {} purchased products for customer ID: {}", products.size(), customerId);
        
        return products;
    }
}