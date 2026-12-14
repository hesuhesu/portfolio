package com.ctl.declaration.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * 수입신고 목록 컬럼별 필터(searchField) 허용 컬럼.
 * FE `DECLARATION_LIST_COLUMNS` (shipping-document-management/declaration-upload/hooks/declarationUploadColumns.ts) 와 매칭.
 * import_declaration_spec s / header h / line l 테이블 alias 는 XML 의 `importDeclarationListJoin` 참고.
 */
public final class ImportDeclarationListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(s.id AS CHAR)");
        // header 컬럼
        ALLOWED.put("declarationNo", "h.declaration_no");
        ALLOWED.put("tradePartnerCode", "h.trade_partner_code");
        ALLOWED.put("tradePartnerCompanyName", "h.trade_partner_company_name");
        ALLOWED.put("transactionType", "h.transaction_type");
        ALLOWED.put("importType", "h.import_type");
        ALLOWED.put("paymentMethod", "h.payment_method");
        ALLOWED.put("blNo", "h.bl_no");
        ALLOWED.put("incoterms", "h.incoterms");
        ALLOWED.put("paymentCurrency", "h.payment_currency");
        ALLOWED.put("paymentAmount", "CAST(h.payment_amount AS CHAR)");
        ALLOWED.put("usdExchangeRate", "CAST(h.usd_exchange_rate AS CHAR)");
        ALLOWED.put("paymentCurrencyExchangeRate", "CAST(h.payment_currency_exchange_rate AS CHAR)");
        ALLOWED.put("totalPackageQty", "CAST(h.total_package_qty AS CHAR)");
        ALLOWED.put("packageQtyUnit", "h.package_qty_unit");
        ALLOWED.put("totalWeight", "CAST(h.total_weight AS CHAR)");
        ALLOWED.put("weightUnit", "h.weight_unit");
        ALLOWED.put("fileNo2", "h.file_no_2");
        // spec/line 공통 키
        ALLOWED.put("lineNo", "CAST(s.line_no AS CHAR)");
        ALLOWED.put("lineNo2", "CAST(s.line_no AS CHAR)");
        ALLOWED.put("rowNo", "CAST(s.row_no AS CHAR)");
        // line 컬럼
        ALLOWED.put("hsCode", "l.hs_code");
        ALLOWED.put("tariffType", "l.tariff_type");
        ALLOWED.put("standardItemName", "l.standard_item_name");
        ALLOWED.put("tradeItemName", "l.trade_item_name");
        ALLOWED.put("customsDutyAppliedRate", "CAST(l.customs_duty_applied_rate AS CHAR)");
        ALLOWED.put("originCountryCode", "l.origin_country_code");
        ALLOWED.put("originMarkingYn", "l.origin_marking_yn");
        ALLOWED.put("originMarkingMethod", "l.origin_marking_method");
        ALLOWED.put("originMarkingExemptionReason", "l.origin_marking_exemption_reason");
        ALLOWED.put("originMarkingDeterminationMethod", "l.origin_marking_determination_method");
        // spec 컬럼
        ALLOWED.put("spec1", "s.spec_1");
        ALLOWED.put("spec2", "s.spec_2");
        ALLOWED.put("spec3", "s.spec_3");
        ALLOWED.put("component1", "s.component_1");
        ALLOWED.put("component2", "s.component_2");
        ALLOWED.put("component3", "s.component_3");
        ALLOWED.put("itemQuantity", "CAST(s.item_quantity AS CHAR)");
        ALLOWED.put("itemQuantityUnit", "s.item_quantity_unit");
        ALLOWED.put("unitPrice", "CAST(s.unit_price AS CHAR)");
        ALLOWED.put("amount", "CAST(s.amount AS CHAR)");
    }

    private ImportDeclarationListSearchColumns() {
    }
}
