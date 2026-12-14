package com.ctl.company.dto.req;

import com.ctl.common.entity.enums.OcrColumnDataType;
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
public class OcrColumnCreateReq {

    @NotNull(message = "템플릿 PK는 필수입니다.")
    @Schema(description = "템플릿 PK")
    private Long templateId;

    @NotBlank(message = "표시명은 필수입니다.")
    @Schema(description = "표시명", example = "Invoice No")
    private String name;

    @NotBlank(message = "컬럼명은 필수입니다.")
    @Schema(description = "OCR 결과 테이블 컬럼명 (snake_case)", example = "invoice_no")
    private String columnName;

    @NotNull(message = "데이터 유형은 필수입니다.")
    @Schema(description = "데이터 유형 (TEXT, DATE, CODE, PRICE)", example = "TEXT")
    private OcrColumnDataType type;

    @Schema(description = "비고", example = "인보이스 번호")
    private String notes;

    @Schema(description = "표시 순서 (미입력 시 맨 뒤에 추가)", example = "1")
    private Integer order;
}
