package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "declaration_prevalidation_item")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DeclarationPrevalidationItem {

    private Long id;
    private Long prevalidationId;
    private String section;
    private String lineNo;
    private String rowNo;
    private String fieldKey;
    private String fieldLabel;
    private String leftValue;
    private String rightValue;
    private Boolean matched;
    private Integer sortOrder;
}
