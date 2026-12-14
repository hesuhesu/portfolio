package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "import_declaration_line")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ImportDeclarationLine {

    @Schema(description = "id")
    private Long id;

    @Schema(description = "업로드 파일 id")
    private Long fileId;

    @Schema(description = "관리번호")
    private String managementNo;

    @Schema(description = "란번호2")
    private String lineNo;

    @Schema(description = "행번호")
    private String rowNo;

    @Schema(description = "란가산금구분")
    private String lineSurchargeType;

    @Schema(description = "란가산율")
    private BigDecimal lineSurchargeRate;

    @Schema(description = "란입력가산금")
    private BigDecimal lineSurchargeAmount;

    @Schema(description = "특수세액계산근거")
    private BigDecimal specialTaxCalculationBasis;

    @Schema(description = "세번부호")
    private String hsCode;

    @Schema(description = "세율구분")
    private String tariffType;

    @Schema(description = "세율설명")
    private String tariffDescription;

    @Schema(description = "표준품명")
    private String standardItemName;

    @Schema(description = "거래품명")
    private String tradeItemName;

    @Schema(description = "상표코드")
    private String brandCode;

    @Schema(description = "상표명")
    private String brandName;

    @Schema(description = "관세사기재1_01")
    private String customsBrokerNote101;

    @Schema(description = "관세사기재1_02")
    private String customsBrokerNote102;

    @Schema(description = "관세사기재1_03")
    private String customsBrokerNote103;

    @Schema(description = "관세사기재1_04")
    private String customsBrokerNote104;

    @Schema(description = "관세사기재2_01")
    private String customsBrokerNote201;

    @Schema(description = "관세사기재2_02")
    private String customsBrokerNote202;

    @Schema(description = "관세사기재2_03")
    private String customsBrokerNote203;

    @Schema(description = "관세사기재2_04")
    private String customsBrokerNote204;

    @Schema(description = "관세사기재2_05")
    private String customsBrokerNote205;

    @Schema(description = "관세사기재2_06")
    private String customsBrokerNote206;

    @Schema(description = "관세사기재2_07")
    private String customsBrokerNote207;

    @Schema(description = "관세사기재2_08")
    private String customsBrokerNote208;

    @Schema(description = "관세사기재2_09")
    private String customsBrokerNote209;

    @Schema(description = "관세사기재2_10")
    private String customsBrokerNote210;

    @Schema(description = "서류첨부여부")
    private String documentAttachmentYn;

    @Schema(description = "총규격수")
    private BigDecimal totalSpecCount;

    @Schema(description = "요건확인서류수")
    private BigDecimal requirementDocCount;

    @Schema(description = "란결제금액")
    private BigDecimal linePaymentAmount;

    @Schema(description = "란운임")
    private BigDecimal lineFreight;

    @Schema(description = "란보험")
    private BigDecimal lineInsurance;

    @Schema(description = "가산비용원화")
    private BigDecimal surchargeCostKrw;

    @Schema(description = "공제비용원화")
    private BigDecimal deductionCostKrw;

    @Schema(description = "기타금액")
    private BigDecimal otherCostAmount;

    @Schema(description = "관세감면구분")
    private String customsDutyReductionType;

    @Schema(description = "관세감면분납부호")
    private String customsDutyInstallmentCode;

    @Schema(description = "관세분납횟수")
    private BigDecimal customsDutyInstallmentCount;

    @Schema(description = "관세감면율")
    private BigDecimal customsDutyReductionRate;

    @Schema(description = "관세율종가")
    private BigDecimal customsDutyAdValoremRate;

    @Schema(description = "관세율종량")
    private BigDecimal customsDutySpecificRate;

    @Schema(description = "관세실행세율")
    private BigDecimal customsDutyAppliedRate;

    @Schema(description = "면세관세")
    private BigDecimal exemptCustomsDuty;

    @Schema(description = "경감관세")
    private BigDecimal reducedCustomsDuty;

    @Schema(description = "실제관세액")
    private BigDecimal actualCustomsDuty;

    @Schema(description = "내국세구분")
    private String internalTaxType;

    @Schema(description = "내국세부호")
    private String internalTaxCode;

    @Schema(description = "내국세면세부호")
    private String internalTaxExemptionCode;

    @Schema(description = "내국세율")
    private BigDecimal internalTaxRate;

    @Schema(description = "내국종량세율")
    private BigDecimal internalSpecificTaxRate;

    @Schema(description = "내국세과표")
    private BigDecimal internalTaxBase;

    @Schema(description = "내국세_1")
    private BigDecimal internalTaxAmount;

    @Schema(description = "내국세면세")
    private BigDecimal internalTaxExempt;

    @Schema(description = "교육세구분")
    private String educationTaxType;

    @Schema(description = "교육세율")
    private BigDecimal educationTaxRate;

    @Schema(description = "교육세면세")
    private BigDecimal educationTaxExempt;

    @Schema(description = "교육세_1")
    private BigDecimal educationTaxAmount;

    @Schema(description = "농특세구분")
    private String ruralSpecialTaxType;

    @Schema(description = "농특세과표")
    private BigDecimal ruralSpecialTaxBase;

    @Schema(description = "농특세세율")
    private BigDecimal ruralSpecialTaxRate;

    @Schema(description = "농특세_1")
    private BigDecimal ruralSpecialTaxAmount;

    @Schema(description = "부가세구분")
    private String vatType;

    @Schema(description = "부가세감면부호")
    private String vatReductionCode;

    @Schema(description = "부가세경감율")
    private BigDecimal vatReductionRate;

    @Schema(description = "부가세과세과표합")
    private BigDecimal vatTaxableBaseTotal;

    @Schema(description = "부가세과표")
    private BigDecimal vatBase;

    @Schema(description = "부가세면세과표_1")
    private BigDecimal vatExemptBaseLine;

    @Schema(description = "면세부가세")
    private BigDecimal exemptVat;

    @Schema(description = "부가세_1")
    private BigDecimal vatAmount;

    @Schema(description = "과세가격원화")
    private BigDecimal taxableValueKrw;

    @Schema(description = "과세가격달러")
    private BigDecimal taxableValueUsd;

    @Schema(description = "란총세액")
    private BigDecimal lineTotalTax;

    @Schema(description = "순중량")
    private BigDecimal netWeight;

    @Schema(description = "순중량단위")
    private String netWeightUnit;

    @Schema(description = "수량")
    private BigDecimal quantity;

    @Schema(description = "수량단위")
    private String quantityUnit;

    @Schema(description = "환급물량")
    private BigDecimal refundQuantity;

    @Schema(description = "환급물량단위")
    private String refundQuantityUnit;

    @Schema(description = "원산지코드")
    private String originCountryCode;

    @Schema(description = "원산지이름")
    private String originCountryName;

    @Schema(description = "특송업체CS")
    private String expressCompanyCs;

    @Schema(description = "CS검사")
    private String csInspection;

    @Schema(description = "원산지표시유무")
    private String originMarkingYn;

    @Schema(description = "원산지표시방법")
    private String originMarkingMethod;

    @Schema(description = "원산지표시형태")
    private String originMarkingForm;

    @Schema(description = "원산지표시면제사유")
    private String originMarkingExemptionReason;

    @Schema(description = "원산지증명서발급번호")
    private String originCertificateIssueNo;

    @Schema(description = "원산지증명서발급일자")
    private String originCertificateIssueDate;

    @Schema(description = "원산지증명서발급국가")
    private String originCertificateIssueCountry;

    @Schema(description = "원산지증명서발급기관")
    private String originCertificateIssueAgency;

    @Schema(description = "원산지증명서원산지기준")
    private String originCertificateCriteria;

    @Schema(description = "원산지증명서발급지역")
    private String originCertificateIssueRegion;

    @Schema(description = "원산지증명서발급담당자")
    private String originCertificateIssueOfficer;

    @Schema(description = "원산지표시결정방법")
    private String originMarkingDeterminationMethod;

    @Schema(description = "용도세율전용물품확인공문번호")
    private String purposeTariffConfirmationDocNo;

    @Schema(description = "원산지증명서발행번호분할여부")
    private String originCertificateSplitYn;

    @Schema(description = "원산지증명서전체수량")
    private BigDecimal originCertificateTotalQty;

    @Schema(description = "원산지증명서사용수량")
    private BigDecimal originCertificateUsedQty;

    @Schema(description = "원산지증명서전체중량")
    private BigDecimal originCertificateTotalWeight;

    @Schema(description = "원산지증명서사용중량")
    private BigDecimal originCertificateUsedWeight;

    @Schema(description = "FTA대상_1")
    private String ftaTargetLine;

    @Schema(description = "주세면세부호")
    private String liquorTaxExemptionCode;

    @Schema(description = "제품원료구분")
    private String productMaterialType;

    @Schema(description = "제품란번호")
    private String productLineNo;

    @Schema(description = "수입검사필요란여부")
    private String importInspectionRequiredYn;

    @Schema(description = "관세사기재란-거래관계")
    private String customsBrokerLineTradeRelation;

    @Schema(description = "관세사기재란-품명규격세번")
    private String customsBrokerLineItemSpecHs;

    @Schema(description = "관세사기재란-검사의견")
    private String customsBrokerLineInspectionOpinion;

    @Schema(description = "탄력구분")
    private String flexibleTariffType;

    @Schema(description = "탄력실행세율")
    private BigDecimal flexibleTariffAppliedRate;

    @Schema(description = "표준품명코드")
    private String standardItemNameCode;

    @Schema(description = "즉시반출신고번호")
    private String immediateReleaseDeclarationNo;

    @Schema(description = "created_at")
    private LocalDateTime createdAt;

    @Schema(description = "updated_at")
    private LocalDateTime updatedAt;

}
