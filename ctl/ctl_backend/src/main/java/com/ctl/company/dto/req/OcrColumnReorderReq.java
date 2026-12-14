package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class OcrColumnReorderReq {

    @NotNull(message = "템플릿 PK는 필수입니다.")
    @Schema(description = "템플릿 PK", example = "1")
    private Long templateId;

    @NotEmpty(message = "OCR 컬럼 PK 목록은 필수입니다.")
    @Schema(
            description = "변경된 순서대로 정렬된 OCR 컬럼 PK 목록 (배열 인덱스 0 = order 1)",
            example = "[10, 12, 11, 15]"
    )
    private List<Long> ocrColumnIds;
}
