package com.ctl.declaration.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

public final class ImportDeclarationListSortColumns {

    public static final String DEFAULT_SORT_BY = "id";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.ofEntries(
            Map.entry("id", "s.id"),
            Map.entry("declarationNo", "h.declaration_no"),
            Map.entry("tradePartnerCode", "h.trade_partner_code"),
            Map.entry("tradePartnerCompanyName", "h.trade_partner_company_name"),
            Map.entry("transactionType", "h.transaction_type"),
            Map.entry("importType", "h.import_type"),
            Map.entry("paymentMethod", "h.payment_method"),
            Map.entry("blNo", "h.bl_no"),
            Map.entry("incoterms", "h.incoterms"),
            Map.entry("paymentAmount", "h.payment_amount"),
            Map.entry("fileNo2", "h.file_no_2"),
            Map.entry("lineNo", "s.line_no"),
            Map.entry("lineNo2", "s.line_no"),
            Map.entry("rowNo", "s.row_no"),
            Map.entry("hsCode", "l.hs_code"),
            Map.entry("standardItemName", "l.standard_item_name"),
            Map.entry("tradeItemName", "l.trade_item_name"),
            Map.entry("originCountryCode", "l.origin_country_code"),
            Map.entry("unitPrice", "s.unit_price"),
            Map.entry("amount", "s.amount")
    );

    private ImportDeclarationListSortColumns() {
    }
}
