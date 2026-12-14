package com.ctl.ocr.dto.res;

import com.ctl.common.entity.enums.TemplateDocumentType;
import com.ctl.company.dto.res.OcrColumnRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 선적서류 OCR 화면 — 템플릿 셀렉트용 (OCR 컬럼 표시명 매핑 포함)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OcrTemplateSelectRes {

    @Schema(description = "템플릿 PK")
    private Long id;

    @Schema(description = "템플릿명")
    private String name;

    @Schema(description = "문서유형")
    private TemplateDocumentType type;

    @Schema(description = "OCR 컬럼 수")
    private int ocrColumnCount;

    @Schema(description = "OCR 컬럼 목록 (표시명·columnName)")
    private List<OcrColumnRes> ocrColumns;
}
