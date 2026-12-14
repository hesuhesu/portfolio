package com.ctl.ocr.support;

import com.ctl.common.entity.enums.OcrColumnDataType;

/**
 * ocr_column 기반 OCR 필드 정의.
 */
public record OcrColumnPromptHint(
        String columnName,
        String jsonKey,
        String name,
        OcrColumnDataType type,
        String notes,
        String templateSource
) {
    public OcrColumnPromptHint(
            String columnName,
            String jsonKey,
            String name,
            OcrColumnDataType type,
            String notes
    ) {
        this(columnName, jsonKey, name, type, notes, null);
    }
}
