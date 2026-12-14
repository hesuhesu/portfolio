package com.ctl.company.dto.req;

import com.ctl.common.entity.enums.TemplateDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TemplateCreateReq {

    @NotBlank(message = "템플릿명은 필수입니다.")
    @Schema(description = "템플릿명", example = "수입 INVOICE 기본 템플릿")
    private String name;

    @NotNull(message = "문서유형은 필수입니다.")
    @Schema(description = "문서유형 (B/L, INV, P/L)", example = "B/L")
    private TemplateDocumentType type;

    @NotBlank(message = "설명은 필수입니다.")
    @Schema(description = "설명", example = "수입 인보이스 OCR 추출용 기초 컬럼 정의")
    private String description;
}
