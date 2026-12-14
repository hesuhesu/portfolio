package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "declaration_prevalidation")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DeclarationPrevalidation {

    private Long id;
    private Long progressStatusId;
    private String declarationNo;
    private String invoiceNo;
    private Long fileId;
    private Boolean fullyMatched;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
