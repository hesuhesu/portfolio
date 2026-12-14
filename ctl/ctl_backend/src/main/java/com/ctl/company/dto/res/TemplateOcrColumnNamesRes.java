package com.ctl.company.dto.res;

import com.ctl.common.entity.enums.TemplateDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * 템플릿 문서유형별 OCR 결과 테이블 컬럼명 목록.
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TemplateOcrColumnNamesRes {

    @Schema(description = "문서유형 (B/L, INV, P/L)")
    private TemplateDocumentType type;

    @Schema(description = "사용 가능한 컬럼명 목록 (snake_case)")
    private List<String> columnNames;
}
