package com.ctl.ocr.support;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * OCR 선적서류 uploads 목록 컬럼별 필터(searchField) 허용 컬럼.
 * FE UploadList `SORT_COLUMNS` (shipping-document-management/shipping-document-history/features/UploadList.tsx) 와 매칭.
 * invoiceNo/blNo/remainingRetentionDays 는 정렬 컬럼과 동일한 subquery/CAST 표현식 사용.
 */
public final class ShippingDocumentListSearchColumns {

    public static final Map<String, String> ALLOWED = new LinkedHashMap<>();

    static {
        ALLOWED.put("id", "CAST(sd.id AS CHAR)");
        ALLOWED.put("uploadedAt", "CAST(sd.created_at AS CHAR)");
        ALLOWED.put("documentType", "sd.type");
        ALLOWED.put("fileName", "sd.file_name");
        ALLOWED.put(
                "invoiceNo",
                "COALESCE("
                        + "(SELECT io.invoice_no FROM invoice_ocr io "
                        + "LEFT JOIN invoice_ocr_material iom ON iom.invoice_ocr_id = io.id "
                        + "WHERE io.shipping_documents_id = sd.id "
                        + "ORDER BY iom.line_no, iom.id, io.id LIMIT 1), "
                        + "(SELECT blo.invoice_no FROM bill_of_landing_ocr blo "
                        + "WHERE blo.shipping_documents_id = sd.id LIMIT 1), "
                        + "(SELECT plo.invoice_no FROM packing_list_ocr plo "
                        + "WHERE plo.shipping_documents_id = sd.id LIMIT 1)"
                        + ")"
        );
        ALLOWED.put(
                "blNo",
                "(SELECT blo.bl_no FROM bill_of_landing_ocr blo "
                        + "WHERE blo.shipping_documents_id = sd.id LIMIT 1)"
        );
        // 업로드일 + 6일 - 오늘 (정렬 컬럼과 동일)
        ALLOWED.put(
                "remainingRetentionDays",
                "CAST(DATEDIFF(DATE_ADD(DATE(sd.created_at), INTERVAL 6 DAY), CURDATE()) AS CHAR)"
        );
    }

    private ShippingDocumentListSearchColumns() {
    }
}
