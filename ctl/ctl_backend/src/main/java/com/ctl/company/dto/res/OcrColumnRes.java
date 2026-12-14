package com.ctl.company.dto.res;

import com.ctl.common.entity.enums.OcrColumnDataType;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OcrColumnRes {

    @Schema(description = "OCR 컬럼 PK")
    private Long id;

    @Schema(description = "표시명")
    private String name;

    @Schema(description = "OCR 결과 테이블 컬럼명 (snake_case)")
    private String columnName;

    @Schema(description = "데이터 유형")
    private OcrColumnDataType type;

    @Schema(description = "비고")
    private String notes;

    @Schema(description = "표시 순서 (1~)")
    private Integer order;

    @Schema(description = "등록 일시")
    private LocalDateTime createdAt;

    @Schema(description = "수정 일시")
    private LocalDateTime updatedAt;

    @Schema(description = "등록자")
    private CompanyMemberRes createdBy;

    @Schema(description = "수정자")
    private CompanyMemberRes updatedBy;
}
