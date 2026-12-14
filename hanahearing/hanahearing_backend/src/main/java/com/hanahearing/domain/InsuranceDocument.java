package com.hanahearing.domain;

import com.hanahearing.insurance.controller.req.InsuranceDocumentCreateReq;
import com.hanahearing.insurance.controller.req.InsuranceDocumentUpdateReq;
import lombok.Getter;
import lombok.Setter;
import org.springframework.util.StringUtils;

import java.time.LocalDate;
/**
 * 의료보험 : 보조기기 급여지급청구
 * 의료보험 청구를 위한 메인 엔티티로, 아래와 같은 관련 파일들이 필요합니다:
 * - 처방전 (PRESCRIPTION) - 필수
 * - 처방전 검사지 (PRESCRIPTION_TEST) - 필수
 * - 본인부담 영수증 (PAYMENT_RECEIPT) - 필수
 * - 세금계산서 (TAX_INVOICE) - 선택사항
 * - 보청기 바코드 (HEARING_AID_BARCODE) - 필수
 * - 지급 청구서 (PAYMENT_CLAIM) - 테이블별도(INSURANCE_PAYMENT_CLAIM) - 필수
 * - 표준계약서 (STANDARD_CONTRACT) - 테이블별도(INSURANCE_STANDARD_CONTRACT) - 필수
 * - 위임장 (AUTHORIZATION) - 테이블별도(INSURANCE_AUTHORIZATION) - 선택사항
 * - 신분증 (IDENTIFICATION) - 필수
 * - 검수확인서 (INSPECTION_CONFIRMATION) - 필수
 */


/**
 * 의료보험 : 보청기 장치 급여지급청구
 * 의료보험 청구를 위한 메인 엔티티로, 아래와 같은 관련 파일들이 필요합니다:
 * - 청력검사지 (HEARING_TEST) - 필수
 * - 피팅리포트 (FITTING_REPORT) - 필수
 * - 자부담영수증 (PAYMENT_RECEIPT) - 필수
 * - 세금계산서 (TAX_INVOICE) - 선택사항
 * - 적합관리급여청구서 (SUITABLE_MANAGEMENT_CLAIM) - 테이블별도(INSURANCE_SUITABLE_MANAGEMENT_CLAIM) - 필수
 * - 위임장 (AUTHORIZATION) - 테이블별도(INSURANCE_AUTHORIZATION) - 선택사항
 * - 신분증 (IDENTIFICATION) - 필수
 */

@Getter
@Setter
public class InsuranceDocument {
    private Long insuranceDocumentId;
    private Long franchiseId; // 가맹점
    private Long saleId; // 판매
    private Long customerId; // 고객
    private Long productId; // 상품
    private Long manufacturerId; // 제조사
    private String delegate; // 위임 D:위임, M:본인
    private Long price; // 금액
    private Long myCharge; // 본인부담금
    private Long delegateAmount; // 위임금액 =price-myCharge
    private String prescription; // 처방전 C:센터, M:본인
    private String inspection; // 검수확인서 C:센터, M:본인
    private String chargeDt; // 청구일
    private String hasIdCard; // 신분증 보유
    private String finished = "N"; // 작성완료 Y:완료, N:미완료
    private String delegateChecked; // 위임액 입금확인 Y:확인, N:미확인
    private Boolean isDeleted = false;

    private LocalDate submitDt1; // 1차 적합 제출일
    private String submitChecked1 = "N"; // 1차 적합 입금 확인 Y:확인, N:미확인
    private LocalDate submitDt2; // 2차 적합 제출일
    private String submitChecked2 = "N"; // 2차 적합 입금 확인 Y:확인, N:미확인
    private LocalDate submitDt3; // 3차 적합 제출일
    private String submitChecked3 = "N"; // 3차 적합 입금 확인 Y:확인, N:미확인
    private LocalDate submitDt4; // 4차 적합 제출일
    private String submitChecked4 = "N"; // 4차 적합 입금 확인 Y:확인, N:미확인
    
    /**
     * InsuranceDocumentCreateReq로부터 도메인 객체 생성
     */
    public static InsuranceDocument createFrom(InsuranceDocumentCreateReq req) {
        InsuranceDocument document = new InsuranceDocument();
        
        // 기본 정보 설정
        document.setFranchiseId(req.getFranchiseId());
        document.setSaleId(req.getSaleId());
        document.setCustomerId(req.getCustomerId());
        document.setProductId(req.getProductId());
        
        // 위임 정보 설정
        document.setDelegate(req.getDelegate());
        document.setPrice(req.getPrice());
        document.setMyCharge(req.getMyCharge());
        document.setDelegateAmount(req.getDelegateAmount());
        
        // 서류 정보 설정
        document.setPrescription(req.getPrescription());
        document.setInspection(req.getInspection());
        document.setChargeDt(req.getChargeDt());
        document.setHasIdCard(req.getHasIdCard());
        
        // 상태 정보 설정
        document.setFinished(!StringUtils.hasText(req.getFinished()) ? "N" : req.getFinished());
        document.setDelegateChecked(req.getDelegateChecked());
        
        // 적합 정보 설정
        document.setSubmitDt1(req.getSubmitDt1());
        document.setSubmitChecked1(!StringUtils.hasText(req.getSubmitChecked1()) ? "N" : req.getSubmitChecked1());
        document.setSubmitDt2(req.getSubmitDt2());
        document.setSubmitChecked2(!StringUtils.hasText(req.getSubmitChecked2()) ? "N" : req.getSubmitChecked2());
        document.setSubmitDt3(req.getSubmitDt3());
        document.setSubmitChecked3(!StringUtils.hasText(req.getSubmitChecked3()) ? "N" : req.getSubmitChecked3());
        document.setSubmitDt4(req.getSubmitDt4());
        document.setSubmitChecked4(!StringUtils.hasText(req.getSubmitChecked4()) ? "N" : req.getSubmitChecked4());
        
        return document;
    }
    
    /**
     * InsuranceDocumentUpdateReq로부터 업데이트
     */
    public void updateFrom(InsuranceDocumentUpdateReq req) {
        if (req.getDelegate() != null) this.setDelegate(req.getDelegate());
        if (req.getProductId() != null) this.setProductId(req.getProductId());
        if (req.getPrice() != null) this.setPrice(req.getPrice());
        if (req.getMyCharge() != null) this.setMyCharge(req.getMyCharge());
        if (req.getPrescription() != null) this.setPrescription(req.getPrescription());
        if (req.getInspection() != null) this.setInspection(req.getInspection());
        if (req.getChargeDt() != null) this.setChargeDt(req.getChargeDt());
        if (req.getHasIdCard() != null) this.setHasIdCard(req.getHasIdCard());
        if (req.getFinished() != null) this.setFinished(req.getFinished());
        if (req.getDelegateChecked() != null) this.setDelegateChecked(req.getDelegateChecked());
        if (req.getSubmitChecked1() != null) this.setSubmitChecked1(req.getSubmitChecked1());
        if (req.getSubmitChecked2() != null) this.setSubmitChecked2(req.getSubmitChecked2());
        if (req.getSubmitChecked3() != null) this.setSubmitChecked3(req.getSubmitChecked3());
        if (req.getSubmitChecked4() != null) this.setSubmitChecked4(req.getSubmitChecked4());
    } // 4차 적합 입금 확인 Y:확인, N:미확인
}

