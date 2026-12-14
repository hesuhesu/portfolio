package com.ctl.common.entity;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "import_declaration_spec")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ImportDeclarationSpec {

    @Schema(description = "id")
    private Long id;

    @Schema(description = "업로드 파일 id")
    private Long fileId;

    @Schema(description = "관리번호")
    private String managementNo;

    @Schema(description = "란번호2")
    private String lineNo;

    @Schema(description = "행번호")
    private String rowNo;

    @Schema(description = "자재코드")
    private String materialCode;

    @Schema(description = "규격1")
    private String spec1;

    @Schema(description = "규격2")
    private String spec2;

    @Schema(description = "규격3")
    private String spec3;

    @Schema(description = "성분1")
    private String component1;

    @Schema(description = "성분2")
    private String component2;

    @Schema(description = "성분3")
    private String component3;

    @Schema(description = "수량_1")
    private BigDecimal itemQuantity;

    @Schema(description = "수량단위_1")
    private String itemQuantityUnit;

    @Schema(description = "단가")
    private BigDecimal unitPrice;

    @Schema(description = "금액")
    private BigDecimal amount;

    @Schema(description = "공사번호")
    private String constructionNo;

    @Schema(description = "created_at")
    private LocalDateTime createdAt;

    @Schema(description = "updated_at")
    private LocalDateTime updatedAt;

}
