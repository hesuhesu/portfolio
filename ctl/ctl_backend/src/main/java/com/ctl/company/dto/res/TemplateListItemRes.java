package com.ctl.company.dto.res;

import com.ctl.common.entity.enums.TemplateDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TemplateListItemRes {

    @Schema(description = "템플릿 PK")
    private Long id;

    @Schema(description = "템플릿명")
    private String name;

    @Schema(description = "문서유형")
    private TemplateDocumentType type;

    @Schema(description = "OCR 컬럼 수")
    private int ocrColumnCount;
}
