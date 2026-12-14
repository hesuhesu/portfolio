package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "import_declaration_header")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ImportDeclarationHeader {

    @Schema(description = "id")
    private Long id;

    @Schema(description = "업로드 파일 id")
    private Long fileId;

    @Schema(description = "그룹식별부호")
    private String groupId;

    @Schema(description = "신고번호")
    private String declarationNo;

    @Schema(description = "관리번호")
    private String managementNo;

    @Schema(description = "란번호2")
    private String lineNo;

    @Schema(description = "행번호")
    private String rowNo;

    @Schema(description = "신고자상호")
    private String declarantCompanyName;

    @Schema(description = "신고인대표자명")
    private String declarantRepresentativeName;

    @Schema(description = "신고인전화번호")
    private String declarantPhone;

    @Schema(description = "신고인전자메일")
    private String declarantEmail;

    @Schema(description = "수입자코드")
    private String importerCode;

    @Schema(description = "수입자상호")
    private String importerCompanyName;

    @Schema(description = "수입자통관고유부호")
    private String importerCustomsId;

    @Schema(description = "수입자구분")
    private String importerType;

    @Schema(description = "납세자코드")
    private String taxpayerCode;

    @Schema(description = "납세자상호")
    private String taxpayerCompanyName;

    @Schema(description = "납세자대표자명")
    private String taxpayerRepresentativeName;

    @Schema(description = "납세자우편번호")
    private String taxpayerPostalCode;

    @Schema(description = "납세자주소")
    private String taxpayerAddress;

    @Schema(description = "납세자통관고유부호")
    private String taxpayerCustomsId;

    @Schema(description = "납세자사업번호구분")
    private String taxpayerBusinessNoType;

    @Schema(description = "납세자사업번호")
    private String taxpayerBusinessNo;

    @Schema(description = "납세자사업장일련번호")
    private String taxpayerBusinessSiteSeq;

    @Schema(description = "납세자전화번호")
    private String taxpayerPhone;

    @Schema(description = "납세자전자메일")
    private String taxpayerEmail;

    @Schema(description = "운송주선인코드")
    private String forwarderCode;

    @Schema(description = "운송주선인상호")
    private String forwarderCompanyName;

    @Schema(description = "무역거래처코드")
    private String tradePartnerCode;

    @Schema(description = "무역거래처상호")
    private String tradePartnerCompanyName;

    @Schema(description = "무역거래처국가코드")
    private String tradePartnerCountryCode;

    @Schema(description = "신고세관")
    private String declarationCustomsOffice;

    @Schema(description = "신고과")
    private String declarationSection;

    @Schema(description = "수입신고번호")
    private String importDeclarationNo;

    @Schema(description = "통관계획")
    private String customsPlan;

    @Schema(description = "신고구분")
    private String declarationType;

    @Schema(description = "신고일자")
    private String declarationDate;

    @Schema(description = "거래구분")
    private String transactionType;

    @Schema(description = "수입종류")
    private String importType;

    @Schema(description = "원산지증명유무")
    private String originCertificateYn;

    @Schema(description = "가격신고서유무")
    private String priceDeclarationYn;

    @Schema(description = "결제방법")
    private String paymentMethod;

    @Schema(description = "입항일자")
    private String arrivalDate;

    @Schema(description = "도착항코드")
    private String arrivalPortCode;

    @Schema(description = "도착항항구명")
    private String arrivalPortName;

    @Schema(description = "도착항항구,공항구분")
    private String arrivalPortAirportType;

    @Schema(description = "선기명")
    private String vesselName;

    @Schema(description = "MasterB/L번호")
    private String masterBlNo;

    @Schema(description = "운수기관")
    private String carrierCode;

    @Schema(description = "운수기관명")
    private String carrierName;

    @Schema(description = "선기코드")
    private String vesselCode;

    @Schema(description = "선기명_1")
    private String vesselName1;

    @Schema(description = "운송형태")
    private String transportMode;

    @Schema(description = "운송용기")
    private String transportContainer;

    @Schema(description = "적출국코드")
    private String loadingCountryCode;

    @Schema(description = "적출국가명")
    private String loadingCountryName;

    @Schema(description = "B/L번호")
    private String blNo;

    @Schema(description = "B/L구분")
    private String blType;

    @Schema(description = "반입일자")
    private String warehousingDate;

    @Schema(description = "장치장부호")
    private String bondedWarehouseCode;

    @Schema(description = "장치장명")
    private String bondedWarehouseName;

    @Schema(description = "장치장소")
    private String bondedWarehouseLocation;

    @Schema(description = "장치장과")
    private String bondedWarehouseSection;

    @Schema(description = "화물관리번호")
    private String cargoManagementNo;

    @Schema(description = "총란수")
    private BigDecimal totalLineCount;

    @Schema(description = "징수형태")
    private String collectionType;

    @Schema(description = "고지서납부기한1")
    private String paymentDueDate1;

    @Schema(description = "고지서납부기한2")
    private String paymentDueDate2;

    @Schema(description = "납부번호")
    private String paymentNo;

    @Schema(description = "세관담당자부호")
    private String customsOfficerCode;

    @Schema(description = "세관담당자이름")
    private String customsOfficerName;

    @Schema(description = "인도조건")
    private String incoterms;

    @Schema(description = "결제통화단위")
    private String paymentCurrency;

    @Schema(description = "입력결제금액")
    private BigDecimal paymentAmount;

    @Schema(description = "USD환율")
    private BigDecimal usdExchangeRate;

    @Schema(description = "결제통화단위환율")
    private BigDecimal paymentCurrencyExchangeRate;

    @Schema(description = "보험료분할여부")
    private String insuranceSplitYn;

    @Schema(description = "보험료총금액")
    private BigDecimal insuranceTotalAmount;

    @Schema(description = "보험료분할신고금액")
    private BigDecimal insuranceSplitAmount;

    @Schema(description = "운임통화단위")
    private String freightCurrency;

    @Schema(description = "운임통화단위환율")
    private BigDecimal freightCurrencyExchangeRate;

    @Schema(description = "입력운임")
    private BigDecimal freightAmount;

    @Schema(description = "계산된운임원화")
    private BigDecimal calculatedFreightKrw;

    @Schema(description = "입력보험료")
    private BigDecimal insuranceAmount;

    @Schema(description = "계산된보험료원화")
    private BigDecimal calculatedInsuranceKrw;

    @Schema(description = "가산금구분")
    private String surchargeType;

    @Schema(description = "가산율")
    private BigDecimal surchargeRate;

    @Schema(description = "가산금통화단위")
    private String surchargeCurrency;

    @Schema(description = "가산금통화단위환율")
    private BigDecimal surchargeCurrencyExchangeRate;

    @Schema(description = "입력가산금")
    private BigDecimal surchargeAmount;

    @Schema(description = "공통사항계산된가산금원화")
    private BigDecimal commonCalculatedSurchargeKrw;

    @Schema(description = "전체계산된가산금원화")
    private BigDecimal totalCalculatedSurchargeKrw;

    @Schema(description = "공제금구분")
    private String deductionType;

    @Schema(description = "공제율")
    private BigDecimal deductionRate;

    @Schema(description = "공제금통화단위")
    private String deductionCurrency;

    @Schema(description = "공제금통화단위환율")
    private BigDecimal deductionCurrencyExchangeRate;

    @Schema(description = "입력공제금")
    private BigDecimal deductionAmount;

    @Schema(description = "공통사항계산된공제금원화")
    private BigDecimal commonCalculatedDeductionKrw;

    @Schema(description = "전체계산된공제금원화")
    private BigDecimal totalCalculatedDeductionKrw;

    @Schema(description = "기타금통화단위")
    private String otherCurrency;

    @Schema(description = "기타금통화단위환율")
    private BigDecimal otherCurrencyExchangeRate;

    @Schema(description = "입력기타금액")
    private BigDecimal otherAmount;

    @Schema(description = "계산된기타금원화")
    private BigDecimal calculatedOtherKrw;

    @Schema(description = "총포장수량")
    private BigDecimal totalPackageQty;

    @Schema(description = "포장수량단위")
    private String packageQtyUnit;

    @Schema(description = "총중량")
    private BigDecimal totalWeight;

    @Schema(description = "중량단위")
    private String weightUnit;

    @Schema(description = "란결제금액합계")
    private BigDecimal linePaymentAmountTotal;

    @Schema(description = "감정가")
    private BigDecimal appraisedValue;

    @Schema(description = "Cif원화")
    private BigDecimal cifKrw;

    @Schema(description = "Cif달러")
    private BigDecimal cifUsd;

    @Schema(description = "관세")
    private BigDecimal customsDuty;

    @Schema(description = "개소세")
    private BigDecimal individualConsumptionTax;

    @Schema(description = "교통세")
    private BigDecimal trafficTax;

    @Schema(description = "주세")
    private BigDecimal liquorTax;

    @Schema(description = "내국세")
    private BigDecimal internalTax;

    @Schema(description = "교육세")
    private BigDecimal educationTax;

    @Schema(description = "농특세")
    private BigDecimal ruralSpecialTax;

    @Schema(description = "부가세총과표")
    private BigDecimal vatTotalTaxBase;

    @Schema(description = "부가세과세과표")
    private BigDecimal vatTaxableBase;

    @Schema(description = "부가세면세과표")
    private BigDecimal vatExemptBase;

    @Schema(description = "부가세")
    private BigDecimal vat;

    @Schema(description = "신고지연가산세")
    private BigDecimal lateDeclarationPenalty;

    @Schema(description = "기타세액")
    private BigDecimal otherTaxAmount;

    @Schema(description = "총세액")
    private BigDecimal totalTaxAmount;

    @Schema(description = "특송업체코드")
    private String expressCompanyCode;

    @Schema(description = "특송업체명")
    private String expressCompanyName;

    @Schema(description = "무역업체참조번호")
    private String tradeCompanyRefNo;

    @Schema(description = "세관기재란")
    private String customsRemarks;

    @Schema(description = "수리일자")
    private String approvalDate;

    @Schema(description = "접수일시")
    private String receiptDatetime;

    @Schema(description = "남북교역여부")
    private String interKoreanTradeYn;

    @Schema(description = "응답형태")
    private String responseType;

    @Schema(description = "전송구분")
    private String transmissionType;

    @Schema(description = "가산일수")
    private BigDecimal penaltyDays;

    @Schema(description = "가산금면제여부")
    private String penaltyExemptionYn;

    @Schema(description = "전송결과")
    private String transmissionResult;

    @Schema(description = "수신결과")
    private String receptionResult;

    @Schema(description = "담당자")
    private String personInCharge;

    @Schema(description = "장치장일련번호")
    private BigDecimal bondedWarehouseSeq;

    @Schema(description = "대행사코드")
    private String agencyCode;

    @Schema(description = "대행사상호")
    private String agencyCompanyName;

    @Schema(description = "B/L분할사유코드")
    private String blSplitReasonCode;

    @Schema(description = "기타사유")
    private String otherReason;

    @Schema(description = "미신고가산세")
    private BigDecimal unreportedPenalty;

    @Schema(description = "미신고가산제적용여부")
    private String unreportedPenaltyExemptionYn;

    @Schema(description = "파일번호1")
    private String fileNo1;

    @Schema(description = "파일번호2")
    private String fileNo2;

    @Schema(description = "C/S검사구분")
    private String csInspectionType;

    @Schema(description = "FTA대상")
    private String ftaTarget;

    @Schema(description = "사용신고구분")
    private String usageDeclarationType;

    @Schema(description = "사용신고일자")
    private String usageDeclarationDate;

    @Schema(description = "작성자")
    private String author;

    @Schema(description = "정정차수")
    private BigDecimal correctionSeq;

    @Schema(description = "첨부")
    private String attachment;

    @Schema(description = "반출")
    private String releaseInfo;

    @Schema(description = "입력일시")
    private String inputDatetime;

    @Schema(description = "수정일시")
    private String sourceUpdateDatetime;

    @Schema(description = "확정신고기한")
    private String confirmedDeclarationDeadline;

    @Schema(description = "해외공급자코드")
    private String overseasSupplierCode;

    @Schema(description = "해외공급자상호")
    private String overseasSupplierCompanyName;

    @Schema(description = "해외공급자국가코드")
    private String overseasSupplierCountryCode;

    @Schema(description = "공통가산금2")
    private BigDecimal commonSurcharge2;

    @Schema(description = "공통가산금2_환율")
    private BigDecimal commonSurcharge2ExchangeRate;

    @Schema(description = "공통가산금2_통화단위")
    private String commonSurcharge2Currency;

    @Schema(description = "공통사항계산된가산금2원화")
    private BigDecimal commonCalculatedSurcharge2Krw;

    @Schema(description = "첨부서류")
    private String attachedDocuments;

    @Schema(description = "입력자")
    private String inputBy;

    @Schema(description = "납부일자")
    private String paymentDate;

    @Schema(description = "created_at")
    private LocalDateTime createdAt;

    @Schema(description = "updated_at")
    private LocalDateTime updatedAt;

}
