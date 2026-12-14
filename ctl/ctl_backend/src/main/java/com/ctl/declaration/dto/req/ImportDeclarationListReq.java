package com.ctl.declaration.dto.req;

import com.ctl.common.page.req.PageReq;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ImportDeclarationListReq extends PageReq {

    @Schema(
            description = "검색어 (신고번호, 관리번호, 무역거래처코드/상호, B/L번호, 파일번호2, 세번부호, 표준품명, 거래품명)",
            example = "41221"
    )
    private String searchKeyword;

    @Schema(description = "거래구분 (정확 일치). 미입력 시 전체", example = "11")
    private String transactionType;

    @Schema(description = "수입종류 (정확 일치). 미입력 시 전체", example = "21")
    private String importType;

    @Schema(
            description = """
                    컬럼별 다중 필터(JSON 배열). 각 항목은 key(컬럼) + value(검색어)이며 AND 조건.
                    예: [{"key":"declarationNo","value":"41221"},{"key":"blNo","value":"KRPUS"}]
                    허용 key: id, declarationNo, tradePartnerCode, tradePartnerCompanyName,
                    transactionType, importType, paymentMethod, blNo, incoterms, paymentCurrency,
                    paymentAmount, usdExchangeRate, paymentCurrencyExchangeRate, totalPackageQty,
                    packageQtyUnit, totalWeight, weightUnit, fileNo2, lineNo, lineNo2, rowNo,
                    hsCode, tariffType, standardItemName, tradeItemName, customsDutyAppliedRate,
                    originCountryCode, originMarkingYn, originMarkingMethod,
                    originMarkingExemptionReason, originMarkingDeterminationMethod,
                    spec1, spec2, spec3, component1, component2, component3,
                    itemQuantity, itemQuantityUnit, unitPrice, amount
                    """,
            example = "[{\"key\":\"declarationNo\",\"value\":\"41221\"}]"
    )
    private String searchField;
}
