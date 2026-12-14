package com.ctl.declaration.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ImportDeclarationListItemRes {

    @Schema(description = "규격 pk")
    private Long id;

    @Schema(description = "관리번호 (삭제 키)")
    private String managementNo;

    @Schema(description = "신고번호")
    private String declarationNo;

    @Schema(description = "무역거래처코드")
    private String tradePartnerCode;

    @Schema(description = "무역거래처상호")
    private String tradePartnerCompanyName;

    @Schema(description = "거래구분")
    private String transactionType;

    @Schema(description = "수입종류")
    private String importType;

    @Schema(description = "결제방법")
    private String paymentMethod;

    @Schema(description = "B/L번호")
    private String blNo;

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

    @Schema(description = "총포장수량")
    private BigDecimal totalPackageQty;

    @Schema(description = "포장수량단위")
    private String packageQtyUnit;

    @Schema(description = "총중량")
    private BigDecimal totalWeight;

    @Schema(description = "중량단위")
    private String weightUnit;

    @Schema(description = "파일번호2")
    private String fileNo2;

    @Schema(description = "란번호 (란번호2와 동일 키 값)")
    private String lineNo;

    @Schema(description = "세번부호")
    private String hsCode;

    @Schema(description = "세율구분")
    private String tariffType;

    @Schema(description = "표준품명")
    private String standardItemName;

    @Schema(description = "거래품명")
    private String tradeItemName;

    @Schema(description = "관세실행세율")
    private BigDecimal customsDutyAppliedRate;

    @Schema(description = "원산지코드")
    private String originCountryCode;

    @Schema(description = "원산지표시유무")
    private String originMarkingYn;

    @Schema(description = "원산지표시방법")
    private String originMarkingMethod;

    @Schema(description = "원산지표시면제사유")
    private String originMarkingExemptionReason;

    @Schema(description = "원산지표시결정방법")
    private String originMarkingDeterminationMethod;

    @Schema(description = "란번호2")
    private String lineNo2;

    @Schema(description = "행번호")
    private String rowNo;

    @Schema(description = "규격1")
    private String spec1;

    @Schema(description = "규격2")
    private String spec2;

    @Schema(description = "규격3")
    private String spec3;

    @Schema(description = "성분1")
    private String component1;

    @Schema(description = "성분2")
    private String component2;

    @Schema(description = "성분3")
    private String component3;

    @Schema(description = "수량_1")
    private BigDecimal itemQuantity;

    @Schema(description = "수량단위_1")
    private String itemQuantityUnit;

    @Schema(description = "단가")
    private BigDecimal unitPrice;

    @Schema(description = "금액")
    private BigDecimal amount;
}
