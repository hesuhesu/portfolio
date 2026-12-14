package com.ctl.ocr.support;

import com.ctl.common.page.SortDirection;
import java.util.Map;

public final class ShippingDocumentListSortColumns {

    public static final String DEFAULT_SORT_BY = "uploadedAt";
    public static final SortDirection DEFAULT_DIRECTION = SortDirection.DESC;

    public static final Map<String, String> ALLOWED = Map.ofEntries(
            Map.entry("id", "sd.id"),
            Map.entry("uploadedAt", "sd.created_at"),
            Map.entry("documentType", "sd.type"),
            Map.entry("fileName", "sd.file_name"),
            Map.entry(
                    "invoiceNo",
                    "COALESCE((SELECT io.invoice_no FROM invoice_ocr io LEFT JOIN invoice_ocr_material iom ON iom.invoice_ocr_id = io.id WHERE io.shipping_documents_id = sd.id ORDER BY iom.line_no, iom.id, io.id LIMIT 1), (SELECT blo.invoice_no FROM bill_of_landing_ocr blo WHERE blo.shipping_documents_id = sd.id LIMIT 1), (SELECT plo.invoice_no FROM packing_list_ocr plo WHERE plo.shipping_documents_id = sd.id LIMIT 1))"
            ),
            Map.entry(
                    "blNo",
                    "(SELECT blo.bl_no FROM bill_of_landing_ocr blo WHERE blo.shipping_documents_id = sd.id LIMIT 1)"
            ),
            // 업로드일 포함 7일 보관 — 프론트 getRemainingRetentionDays 와 동일 (마지막 보관일 = 업로드일 + 6일)
            Map.entry(
                    "remainingRetentionDays",
                    "DATEDIFF(DATE_ADD(DATE(sd.created_at), INTERVAL 6 DAY), CURDATE())"
            )
    );

    private ShippingDocumentListSortColumns() {
    }
}
