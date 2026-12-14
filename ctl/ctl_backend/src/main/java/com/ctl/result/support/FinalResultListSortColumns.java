package com.ctl.result.support;

import java.util.Map;

public final class FinalResultListSortColumns {

    public static final String DEFAULT_SORT_BY = "createdAt";
    public static final String DEFAULT_DIRECTION = "DESC";

    public static final Map<String, String> ALLOWED = Map.of(
            "id", "fr.id",
            "invoiceNo", "ps.invoice_no",
            "url", "fr.url",
            "createdAt", "fr.created_at"
    );

    private FinalResultListSortColumns() {
    }
}
