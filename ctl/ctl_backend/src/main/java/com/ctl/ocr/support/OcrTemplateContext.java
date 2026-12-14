package com.ctl.ocr.support;

import java.util.List;

/**
 * OCR 프롬프트에 포함할 ocr_column 힌트.
 */
public record OcrTemplateContext(
        List<OcrColumnPromptHint> columnHints
) {
}
