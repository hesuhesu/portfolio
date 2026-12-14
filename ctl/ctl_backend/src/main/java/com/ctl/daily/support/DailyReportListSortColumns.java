package com.ctl.daily.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

public final class DailyReportListSortColumns {

    public static final String DEFAULT_SORT_BY = "id";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.ofEntries(
            Map.entry("id", "drd.id"),
            Map.entry("deliveryNo", "drd.delivery_no"),
            Map.entry("lineNo", "drd.line_no"),
            Map.entry("orderNo", "drd.order_no"),
            Map.entry("materialNo", "drd.material_no"),
            Map.entry("description", "drd.description"),
            Map.entry("qty", "drd.qty"),
            Map.entry("uom", "drd.uom"),
            Map.entry("unitPrice", "drd.unit_price"),
            Map.entry("extendedPrice", "drd.extended_price"),
            Map.entry("coo", "drd.coo"),
            Map.entry("hts2000", "drd.hts_2000"),
            Map.entry("trackNumber", "drd.track_number")
    );

    private DailyReportListSortColumns() {
    }
}
