package com.ctl.company.dto.res;

import com.ctl.common.entity.enums.TemplateDocumentType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TemplateDetailRes {

    @Schema(description = "템플릿 PK")
    private Long id;

    @Schema(description = "템플릿명")
    private String name;

    @Schema(description = "문서유형")
    private TemplateDocumentType type;

    @Schema(description = "설명")
    private String description;

    @Schema(description = "소속 업체")
    private TemplateCompanyRes company;

    @Schema(description = "OCR 컬럼 수")
    private int ocrColumnCount;

    @Schema(description = "OCR 컬럼 목록")
    private List<OcrColumnRes> ocrColumns;

    @Schema(description = "등록 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "등록자")
    private CompanyMemberRes createdBy;

    @Schema(description = "수정자")
    private CompanyMemberRes updatedBy;
}
