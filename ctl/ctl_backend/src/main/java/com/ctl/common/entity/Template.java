package com.ctl.common.entity;

import com.ctl.common.entity.enums.TemplateDocumentType;
import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "템플릿")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Template extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "템플릿 명")
    private String name;

    @Schema(description = "문서유형 (B/L, INV, P/L)")
    private TemplateDocumentType type;

    @Schema(description = "설명")
    private String description;

    @Schema(description = "업체 외래키")
    private Long companyId;
}
