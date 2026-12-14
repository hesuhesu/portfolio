package com.ctl.company.support;

import com.ctl.common.entity.enums.TemplateDocumentType;
import com.ctl.common.exception.CommonExceptions;
import java.util.Locale;
import java.util.Set;

import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.common.exception.enums.ExceptionEnum.MISSING_REQUIRED_FIELD;

/**
 * 템플릿 문서유형별 OCR 결과 테이블 컬럼명 허용 목록.
 * - B/L → bill_of_landing_ocr
 * - P/L → packing_list_ocr
 * - INV → invoice_ocr, invoice_ocr_material
 */
public final class OcrColumnNameValidator {

    /** packing_list_ocr */
    private static final Set<String> PL_COLUMNS = Set.of(
            "invoice_no",
            "pieces"
    );

    /** bill_of_landing_ocr */
    private static final Set<String> BL_COLUMNS = Set.of(
            "invoice_no",
            "bl_no",
            "weight",
            "pieces",
            "shipper",
            "consignee",
            "type"
    );

    /** invoice_ocr (헤더), invoice_ocr_material (라인) */
    private static final Set<String> INV_COLUMNS = Set.of(
            "invoice_no",
            "material_no",
            "quantity",
            "uom",
            "unit_price",
            "extended_price",
            "coo",
            "invoice_total",
            "hs_code",
            "exporter",
            "consignee",
            "line_no"
    );

    private OcrColumnNameValidator() {
    }

    /**
     * 문서유형에 맞는 컬럼명인지 검증한다. (snake_case)
     */
    public static String validateAndNormalize(TemplateDocumentType documentType, String columnName) {
        if (columnName == null || columnName.isBlank()) {
            throw new CommonExceptions(MISSING_REQUIRED_FIELD, " [컬럼명]");
        }

        String normalized = columnName.trim().toLowerCase(Locale.ROOT);
        if (!allowedColumns(documentType).contains(normalized)) {
            throw new CommonExceptions(INVALID_PARAMETER, " [해당 문서유형에서 사용할 수 없는 컬럼명입니다.]");
        }

        return normalized;
    }

    public static Set<String> allowedColumns(TemplateDocumentType documentType) {
        if (documentType == null) {
            throw new CommonExceptions(INVALID_PARAMETER, " [문서유형]");
        }

        return switch (documentType) {
            case PL -> PL_COLUMNS;
            case BL -> BL_COLUMNS;
            case INV -> INV_COLUMNS;
        };
    }
}
