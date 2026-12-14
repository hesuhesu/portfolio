package com.hanahearing.domain.enums;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;

/**
 * 의료보험 청구에 필요한 파일 유형 정의
 */
@Getter
public enum InsuranceFileType {
    PRESCRIPTION("처방전", "prescription"),
    PRESCRIPTION_TEST("처방전 검사지", "prescription_test"),
    PAYMENT_RECEIPT("본인부담 영수증", "payment_receipt"),
    TAX_INVOICE("세금계산서", "tax_invoice"),
    HEARING_AID_BARCODE("보청기 바코드", "hearing_aid_barcode"),
    PAYMENT_CLAIM("지급청구서", "payment_claim"),
    STANDARD_CONTRACT("표준계약서", "standard_contract"),
    AUTHORIZATION("위임장", "authorization"),
    IDENTIFICATION("신분증", "identification"),
    INSPECTION_CONFIRMATION("검수확인서", "inspection_confirmation"),
    // 검수확인서와 별도 행으로 첨부하는 검사지 PDF
    INSPECTION_CONFIRMATION_TEST("검수확인서 검사지", "inspection_confirmation_test"),
    OTHER_DOCUMENTS("기타서류", "other_documents"),

    // 서명 파일
    PAYMENT_CLAIM_RECIPIENT_SIGN("지급 청구서 수급자 서명", "payment_claim_sign_recipient_sign"),
    PAYMENT_CLAIM_CLAIMANT_SIGN("지급 청구서 청구인 서명", "payment_claim_claimant_sign"),
    STANDARD_CONTRACT_RECIPIENT_SIGN("표준계약서 갑(수급자) 서명", "standard_contract_recipient_sign"),
    STANDARD_CONTRACT_SELLER_SIGN("표준계약서 을(판매자) 서명", "standard_contract_seller_sign"),
    STANDARD_CONTRACT_DEPUTY_SIGN("표준계약서 병(수급자의 대리인) 서명", "standard_contract_deputy_sign"),
    AUTHORIZATION_SIGN("위임장 서명", "authorization_sign");

    private final String description;
    private final String fileKeyPrefix;

    InsuranceFileType(String description, String fileKeyPrefix) {
        this.description = description;
        this.fileKeyPrefix = fileKeyPrefix;
    }
}
