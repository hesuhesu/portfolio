package com.ctl.ocr.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Getter;

@Getter
public class OcrExtractTemplateIds {

    @Schema(description = "B/L OCR 템플릿 PK (선택)")
    private final Long blTemplateId;

    @Schema(description = "Invoice OCR 템플릿 PK (선택, _INV·_IP 파일에 적용)")
    private final Long invTemplateId;

    @Schema(description = "Packing List OCR 템플릿 PK (선택, _PL·_IP 파일에 적용)")
    private final Long plTemplateId;

    public OcrExtractTemplateIds(Long blTemplateId, Long invTemplateId, Long plTemplateId) {
        this.blTemplateId = blTemplateId;
        this.invTemplateId = invTemplateId;
        this.plTemplateId = plTemplateId;
    }
}
