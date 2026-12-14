package com.hanahearing.insurance.service;

import com.hanahearing.common.utils.ListSortUtils;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.InsuranceDocument;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.insurance.controller.req.InsuranceDocumentCreateReq;
import com.hanahearing.insurance.controller.req.InsuranceDocumentSearchReq;
import com.hanahearing.insurance.controller.req.InsuranceDocumentUpdateReq;
import com.hanahearing.insurance.dto.InsuranceDocumentDTO;
import com.hanahearing.insurance.controller.res.InsuranceDocumentSearchRes;
import com.hanahearing.insurance.device.mapper.InsuranceDeviceFileMapper;
import com.hanahearing.insurance.mapper.InsuranceDocumentMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * 보험서류 서비스
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class InsuranceDocumentService {

    /** FE sortBy → SQL (No./체크박스 제외). 진행률·내구연한은 계산 필드와 동일 의미의 표현식 */
    private static final Map<String, String> INSURANCE_DOCUMENT_LIST_SORT = Map.ofEntries(
            Map.entry("insuranceDocumentId", "id.insurance_document_id"),
            Map.entry("progress",
                    "CASE"
                            + " WHEN id.submit_checked4 = 'Y' THEN 4"
                            + " WHEN id.submit_checked3 = 'Y' THEN 3"
                            + " WHEN id.submit_checked2 = 'Y' THEN 2"
                            + " WHEN id.submit_checked1 = 'Y' THEN 1"
                            + " ELSE 0 END"),
            Map.entry("centerName", ListSortUtils.text("f.center_name")),
            // 내구연한 월/일 = 판매일+5년 잔여 → sale_date 와 동일 순서
            Map.entry("dDayM", "s.sale_date"),
            Map.entry("dDayD", "s.sale_date"),
            Map.entry("saleDate", "s.sale_date"),
            Map.entry("customerName", ListSortUtils.text("c.name")),
            Map.entry("customerBirth", "c.birth"),
            Map.entry("isBeneficiary", "c.is_beneficiary"),
            Map.entry("delegate", ListSortUtils.text("id.delegate")),
            Map.entry("productName", ListSortUtils.text("p.product_name")),
            Map.entry("price", "id.price"),
            Map.entry("myCharge", "id.my_charge"),
            Map.entry("delegateAmount", "id.delegate_amount"),
            Map.entry("prescription", "id.prescription"),
            Map.entry("inspection", "id.inspection"),
            Map.entry("chargeDt", "id.charge_dt"),
            Map.entry("hasIdCard", "id.has_id_card"),
            Map.entry("finished", "id.finished"),
            Map.entry("delegateChecked", "id.delegate_checked"),
            Map.entry("submitDt1", "id.submit_dt1"),
            Map.entry("submitChecked1", "id.submit_checked1"),
            Map.entry("submitDt2", "id.submit_dt2"),
            Map.entry("submitChecked2", "id.submit_checked2"),
            Map.entry("submitDt3", "id.submit_dt3"),
            Map.entry("submitChecked3", "id.submit_checked3"),
            Map.entry("submitDt4", "id.submit_dt4"),
            Map.entry("submitChecked4", "id.submit_checked4"),
            // 보조기기 목록(accessory): 표준계약서/급여청구서 최초 출력일, 내구연한 기준 계약일
            Map.entry("buyContractDt", "pl2.created_at"),
            Map.entry("payContractDt", "pl1.created_at"),
            Map.entry("standardContractDt", "isc.contract_dt"),
            // 적합관리(device) 1~4차: 표시 상태와 동일 순서 (조건미달=0, 작성가능=2, 완료=3)
            // ListSortUtils가 끝에 ASC/DESC만 붙이므로 단일 표현식만 사용
            Map.entry("txt1",
                    "CASE"
                            + " WHEN s.sale_date IS NULL THEN 0"
                            + " WHEN id.submit_dt1 IS NOT NULL AND COALESCE(id.submit_checked1,'N') = 'Y' THEN 3"
                            + " WHEN id.submit_dt1 IS NOT NULL THEN 2"
                            + " WHEN CURRENT_DATE < (s.sale_date + INTERVAL '1 year') THEN 0"
                            + " WHEN CURRENT_DATE > (s.sale_date + INTERVAL '5 years') THEN 0"
                            + " ELSE 2 END"),
            Map.entry("txt2",
                    "CASE"
                            + " WHEN s.sale_date IS NULL THEN 0"
                            + " WHEN id.submit_dt2 IS NOT NULL AND COALESCE(id.submit_checked2,'N') = 'Y' THEN 3"
                            + " WHEN id.submit_dt2 IS NOT NULL THEN 2"
                            + " WHEN CURRENT_DATE < (s.sale_date + INTERVAL '2 years') THEN 0"
                            + " WHEN CURRENT_DATE > (s.sale_date + INTERVAL '5 years') THEN 0"
                            + " ELSE 2 END"),
            Map.entry("txt3",
                    "CASE"
                            + " WHEN s.sale_date IS NULL THEN 0"
                            + " WHEN id.submit_dt3 IS NOT NULL AND COALESCE(id.submit_checked3,'N') = 'Y' THEN 3"
                            + " WHEN id.submit_dt3 IS NOT NULL THEN 2"
                            + " WHEN CURRENT_DATE < (s.sale_date + INTERVAL '3 years') THEN 0"
                            + " WHEN CURRENT_DATE > (s.sale_date + INTERVAL '5 years') THEN 0"
                            + " ELSE 2 END"),
            Map.entry("txt4",
                    "CASE"
                            + " WHEN s.sale_date IS NULL THEN 0"
                            + " WHEN id.submit_dt4 IS NOT NULL AND COALESCE(id.submit_checked4,'N') = 'Y' THEN 3"
                            + " WHEN id.submit_dt4 IS NOT NULL THEN 2"
                            + " WHEN CURRENT_DATE < (s.sale_date + INTERVAL '4 years') THEN 0"
                            + " WHEN CURRENT_DATE > (s.sale_date + INTERVAL '5 years') THEN 0"
                            + " ELSE 2 END"));

    private final InsuranceDocumentMapper insuranceDocumentMapper;
    private final InsuranceDeviceFileMapper insuranceDeviceFileMapper;
    private final CustomerMapper customerMapper;

    /**
     * 보험서류 목록 검색 (페이지네이션)
     */
    @Transactional(readOnly = true)
    public InsuranceDocumentSearchRes searchInsuranceDocuments(InsuranceDocumentSearchReq req) {
        // 페이지네이션 파라미터 처리
        int page = req.getPage() != null && req.getPage() > 0 ? req.getPage() : 1;
        int size = req.getSize() != null && req.getSize() > 0 ? req.getSize() : 10;
        int offset = (page - 1) * size;
        
        // 날짜 범위가 있으면 +1일 처리 (endDt < 다음날 조건으로 변환)
        LocalDate endDtPlusOne = req.getEndDt() != null ? req.getEndDt().plusDays(1) : null;

        req.setOrderBy(ListSortUtils.resolveOrderBy(
                req.getSortBy(),
                req.getSortDir(),
                INSURANCE_DOCUMENT_LIST_SORT,
                "id.insurance_document_id DESC"));
        
        // 데이터 목록 조회
        List<InsuranceDocumentDTO> list = insuranceDocumentMapper.searchInsuranceDocuments(
                req.getFranchiseId(),
                req.getManufacturerId(),
                req.getProductId(),
                req.getStatus(),
                req.getStartDt(),
                endDtPlusOne,
                size,
                offset,
                req.getOrderBy()
        );
        
        // 각 DTO에서 계산 필드 처리
        for (InsuranceDocumentDTO doc : list) {
            doc.calculateFields();
        }
        
        // 전체 개수 조회
        int totalCount = insuranceDocumentMapper.searchInsuranceDocumentsCount(
                req.getFranchiseId(),
                req.getManufacturerId(),
                req.getProductId(),
                req.getStatus(),
                req.getStartDt(),
                endDtPlusOne
        );
        
        // 프로젝트 컨벤션에 따른 Response DTO로 변환
        return InsuranceDocumentSearchRes.builder()
                .list(list)
                .totalCount(totalCount)
                .build();
    }
    
    /**
     * 보험서류 생성
     */
    public Long createInsuranceDocument(InsuranceDocumentCreateReq req) {
        // 기본 InsuranceDocument 생성만 수행
        InsuranceDocument document = InsuranceDocument.createFrom(req);
        insuranceDocumentMapper.insertInsuranceDocument(document);
        Customer customer = customerMapper.selectCustomerById(req.getCustomerId());
        customer.setIsBeneficiary(req.getIsBeneficiary());
        customerMapper.updateCustomer(CustomerRegisterRequest.from(customer));
        
        log.info("Insurance document created - documentId: {}", 
                 document.getInsuranceDocumentId());
        
        return document.getInsuranceDocumentId();
    }
    
    /**
     * 보험서류 리스트 수정 (각 건별로 개별 수정)
     */
    public int updateInsuranceDocuments(List<InsuranceDocumentUpdateReq> updates) {
        int totalUpdated = 0;
        for (InsuranceDocumentUpdateReq req : updates) {
            totalUpdated += insuranceDocumentMapper.updateInsuranceDocument(req);
            Customer customer = customerMapper.selectCustomerById(req.getCustomerId());
            customer.setIsBeneficiary(req.getIsBeneficiary());
            customerMapper.updateCustomer(CustomerRegisterRequest.from(customer));
        }
        return totalUpdated;
    }

    /**
     * 보험서류 다중 소프트 삭제
     */
    public int deleteInsuranceDocuments(List<Long> insuranceDocumentIds) {
        if (insuranceDocumentIds == null || insuranceDocumentIds.isEmpty()) {
            return 0;
        }
        
        int deletedCount = insuranceDocumentMapper.softDeleteInsuranceDocuments(insuranceDocumentIds);
        log.info("Insurance documents soft deleted - requested: {}, deleted: {}", 
                insuranceDocumentIds.size(), deletedCount);
        
        return deletedCount;
    }
    
    /**
     * Device 타입 팩스 전송 가능 여부 검증
     * 
     * @param insuranceId 보험 문서 ID
     * @throws CommonException 전송 불가 조건 시
     */
    public void validateDeviceFaxTransmission(Integer insuranceId) {
        InsuranceDocument doc = insuranceDocumentMapper.findById(insuranceId.longValue());
        if (doc == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_INSURANCE_DOCUMENT);
        }
        
        // 4차까지 모두 입금 확인 완료 시
        if ("Y".equals(doc.getSubmitChecked4())) {
            throw new CommonException(ExceptionCode.ALL_ORDERS_COMPLETED);
        }
        
        // 판매일 조회
        LocalDate saleDate = insuranceDocumentMapper.getSaleDateByInsuranceId(insuranceId);
        if (saleDate == null) {
            throw new CommonException(ExceptionCode.NOT_FOUND_SALE_DATE);
        }
        
        LocalDate today = LocalDate.now();
        
        // 입금 확인된 차수의 다음 차수 날짜 조건 검증
        if ("Y".equals(doc.getSubmitChecked3()) && doc.getSubmitDt4() == null) {
            // 3차 입금 확인, 4차 미제출 -> 4차 조건 확인 (3차 제출일로부터 1년)
            if (doc.getSubmitDt3() != null && today.isBefore(doc.getSubmitDt3().plusYears(1))) {
                throw new CommonException(ExceptionCode.NOT_ELIGIBLE_YET, 
                    "4차 적합관리는 3차 제출일로부터 1년 후 가능합니다");
            }
        } else if ("Y".equals(doc.getSubmitChecked2()) && doc.getSubmitDt3() == null) {
            // 2차 입금 확인, 3차 미제출 -> 3차 조건 확인 (2차 제출일로부터 1년)
            if (doc.getSubmitDt2() != null && today.isBefore(doc.getSubmitDt2().plusYears(1))) {
                throw new CommonException(ExceptionCode.NOT_ELIGIBLE_YET, 
                    "3차 적합관리는 2차 제출일로부터 1년 후 가능합니다");
            }
        } else if ("Y".equals(doc.getSubmitChecked1()) && doc.getSubmitDt2() == null) {
            // 1차 입금 확인, 2차 미제출 -> 2차 조건 확인 (1차 제출일로부터 1년)
            if (doc.getSubmitDt1() != null && today.isBefore(doc.getSubmitDt1().plusYears(1))) {
                throw new CommonException(ExceptionCode.NOT_ELIGIBLE_YET, 
                    "2차 적합관리는 1차 제출일로부터 1년 후 가능합니다");
            }
        } else if (doc.getSubmitDt1() == null) {
            // 1차 미제출 -> 1차 조건 확인 (판매일로부터 1년)
            if (today.isBefore(saleDate.plusYears(1))) {
                throw new CommonException(ExceptionCode.NOT_ELIGIBLE_YET, 
                    "1차 적합관리는 판매일로부터 1년 후 가능합니다");
            }
        }
    }
    
    /**
     * 파일 키 목록에 급여청구서 파일 포함 여부 확인
     * 
     * @param fileKeys 파일 키 목록
     * @return 급여청구서 포함 여부
     */
    public boolean checkSuitableManagementClaimFile(List<String> fileKeys) {
        return insuranceDeviceFileMapper.checkFileTypeByKeys(
            fileKeys, "SUITABLE_MANAGEMENT_CLAIM") > 0;
    }
    
    /**
     * 적합관리 차수 업데이트
     * submitChecked가 "N"이거나 null인 차수에만 업데이트
     * 
     * @param insuranceId 보험 문서 ID
     */
    public void updateSuitableManagementOrder(Integer insuranceId) {
        InsuranceDocument doc = insuranceDocumentMapper.findById(insuranceId.longValue());
        LocalDate today = LocalDate.now();
        
        // 미확인 차수 찾아서 업데이트
        if (doc.getSubmitDt1() == null || 
            (doc.getSubmitDt1() != null && !"Y".equals(doc.getSubmitChecked1()))) {
            insuranceDocumentMapper.updateSubmitDt1(insuranceId, today);
            log.info("1차 적합관리 제출일 업데이트 - insuranceId: {}, date: {}", insuranceId, today);
        } else if (doc.getSubmitDt2() == null || 
                   (doc.getSubmitDt2() != null && !"Y".equals(doc.getSubmitChecked2()))) {
            insuranceDocumentMapper.updateSubmitDt2(insuranceId, today);
            log.info("2차 적합관리 제출일 업데이트 - insuranceId: {}, date: {}", insuranceId, today);
        } else if (doc.getSubmitDt3() == null || 
                   (doc.getSubmitDt3() != null && !"Y".equals(doc.getSubmitChecked3()))) {
            insuranceDocumentMapper.updateSubmitDt3(insuranceId, today);
            log.info("3차 적합관리 제출일 업데이트 - insuranceId: {}, date: {}", insuranceId, today);
        } else if (doc.getSubmitDt4() == null || 
                   (doc.getSubmitDt4() != null && !"Y".equals(doc.getSubmitChecked4()))) {
            insuranceDocumentMapper.updateSubmitDt4(insuranceId, today);
            log.info("4차 적합관리 제출일 업데이트 - insuranceId: {}, date: {}", insuranceId, today);
        }
    }

}