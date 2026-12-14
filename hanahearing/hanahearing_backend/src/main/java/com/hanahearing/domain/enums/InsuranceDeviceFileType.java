package com.hanahearing.domain.enums;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;

/**
 * 의료보험 보청기 장치 청구에 필요한 파일 유형 정의
 */
@Getter
public enum InsuranceDeviceFileType {
    @Schema(description = "청력검사지")
    HEARING_TEST("청력검사지", "hearing_test", true),
    
    @Schema(description = "피팅리포트")
    FITTING_REPORT("피팅리포트", "fitting_report", true),
    
    @Schema(description = "자부담영수증")
    PAYMENT_RECEIPT("자부담영수증", "payment_receipt", true),
    
    @Schema(description = "세금계산서")
    TAX_INVOICE("세금계산서", "tax_invoice", false),
    
    @Schema(description = "적합관리급여청구서 1차")
    SUITABLE_MANAGEMENT_CLAIM("적합관리급여청구서_1차", "suitable_management_claim", true),

    @Schema(description = "적합관리급여청구서 2차")
    SUITABLE_MANAGEMENT_CLAIM_SECOND("적합관리급여청구서_2차", "suitable_management_claim_second", true),

    @Schema(description = "적합관리급여청구서 3차")
    SUITABLE_MANAGEMENT_CLAIM_THIRD("적합관리급여청구서_3차", "suitable_management_claim_third", true),

    @Schema(description = "적합관리급여청구서 4차")
    SUITABLE_MANAGEMENT_CLAIM_FOURTH("적합관리급여청구서_4차", "suitable_management_claim_fourth", true),
    
    @Schema(description = "위임장")
    AUTHORIZATION("위임장", "authorization", false),
    
    @Schema(description = "신분증")
    IDENTIFICATION("신분증", "identification", true),

    @Schema(description = "기타서류")
    OTHER_DOCUMENTS("기타서류", "other_documents", false),

    // 서명 파일 추가
    @Schema(description = "적합관리급여청구서 1차 서명")
    SUITABLE_MANAGEMENT_CLAIM_SIGN("적합관리급여청구서_1차_서명", "suitable_management_claim_sign", false),

    @Schema(description = "적합관리급여청구서 2차 서명")
    SUITABLE_MANAGEMENT_CLAIM_SECOND_SIGN("적합관리급여청구서_2차_서명", "suitable_management_claim_second_sign", false),

    @Schema(description = "적합관리급여청구서 3차 서명")
    SUITABLE_MANAGEMENT_CLAIM_THIRD_SIGN("적합관리급여청구서_3차_서명", "suitable_management_claim_third_sign", false),

    @Schema(description = "적합관리급여청구서 4차 서명")
    SUITABLE_MANAGEMENT_CLAIM_FOURTH_SIGN("적합관리급여청구서_4차_서명", "suitable_management_claim_fourth_sign", false),

    @Schema(description = "적합관리급여청구서 1차 청구인 서명 (본인청구)")
    SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN("적합관리급여청구서_1차_청구인서명", "suitable_management_claim_claimant_sign", false),

    @Schema(description = "적합관리급여청구서 2차 청구인 서명 (본인청구)")
    SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_SECOND("적합관리급여청구서_2차_청구인서명", "suitable_management_claim_claimant_sign_second", false),

    @Schema(description = "적합관리급여청구서 3차 청구인 서명 (본인청구)")
    SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_THIRD("적합관리급여청구서_3차_청구인서명", "suitable_management_claim_claimant_sign_third", false),

    @Schema(description = "적합관리급여청구서 4차 청구인 서명 (본인청구)")
    SUITABLE_MANAGEMENT_CLAIM_CLAIMANT_SIGN_FOURTH("적합관리급여청구서_4차_청구인서명", "suitable_management_claim_claimant_sign_fourth", false),

    @Schema(description = "위임장 서명")
    AUTHORIZATION_SIGN("위임장_서명", "authorization_sign", false);

    private final String description;
    private final String fileKeyPrefix;
    private final boolean required;

    InsuranceDeviceFileType(String description, String fileKeyPrefix, boolean required) {
        this.description = description;
        this.fileKeyPrefix = fileKeyPrefix;
        this.required = required;
    }

    /**
     * 필수 파일 여부 확인
     * @return true if required, false otherwise
     */
    public boolean isRequired() {
        return this.required;
    }

    /**
     * 서명 파일 여부 확인
     * @return true if signature file, false otherwise
     */
    public boolean isSignature() {
        return this.name().endsWith("_SIGN");
    }
}
