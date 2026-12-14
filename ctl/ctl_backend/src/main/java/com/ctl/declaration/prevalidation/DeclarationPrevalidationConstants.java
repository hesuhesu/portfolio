package com.ctl.declaration.prevalidation;

import java.util.Set;

/** 신고서 사전검증 고정값·필드 키 */
public final class DeclarationPrevalidationConstants {

    public static final String SECTION_COMMON = "COMMON";
    public static final String SECTION_LINE = "LINE";
    public static final String SECTION_LINE_ROW = "LINE_ROW";

    public static final String EXPECTED_QUANTITY_UNIT = "EA";
    public static final String EXPECTED_TRADE_PARTNER = "LAM RESEARCH INTERNATIONAL";
    public static final String PAYMENT_TT = "TT";
    public static final String PAYMENT_GN = "GN";

    public static final Set<String> TT_ORDER_NO_PREFIXES = Set.of("35", "37", "45");

    public static final String FIELD_PAYMENT_METHOD_ORDER_NO = "paymentMethodOrderNo";
    public static final String FIELD_PAYMENT_METHOD_TX_TYPE = "paymentMethodTransactionType";
    public static final String FIELD_LINE_PAYMENT_AMOUNT_TOTAL = "linePaymentAmountTotal";
    public static final String FIELD_TRADE_PARTNER = "tradePartner";
    public static final String FIELD_INCOTERMS = "incoterms";
    public static final String FIELD_PAYMENT_AMOUNT = "paymentAmount";
    public static final String FIELD_HS_CODE = "hsCode";
    public static final String FIELD_SPEC_1 = "spec1";
    public static final String FIELD_QUANTITY = "quantity";
    public static final String FIELD_QUANTITY_UNIT = "quantityUnit";
    public static final String FIELD_UNIT_PRICE = "unitPrice";
    public static final String FIELD_AMOUNT = "amount";
    public static final String FIELD_ORIGIN_COUNTRY_CODE = "originCountryCode";

    private DeclarationPrevalidationConstants() {
    }
}
