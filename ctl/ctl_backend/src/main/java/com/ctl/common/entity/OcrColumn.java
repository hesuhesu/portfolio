package com.ctl.common.entity;

import com.ctl.common.entity.enums.OcrColumnDataType;
import com.ctl.common.entity.global.BaseTimeAudit;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Schema(description = "ocr 컬럼")
@Data
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class OcrColumn extends BaseTimeAudit {

    @Schema(description = "pk")
    private Long id;

    @Schema(description = "표시명")
    private String name;

    @Schema(description = "데이터 유형 (TEXT, DATE, CODE, PRICE)")
    private OcrColumnDataType type;

    @Schema(description = "비고")
    private String notes;

    @Schema(description = "순서 (1~)")
    private Integer order;

    @Schema(description = "OCR 데이터 매핑 컬럼명 (ex. invoice_no, bl_no)")
    private String columnName;

    @Schema(description = "템플릿 외래키")
    private Long templateId;
}
