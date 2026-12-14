package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterRowValueItemReq {

    @NotNull(message = "컬럼 정의 PK는 필수입니다.")
    @Schema(description = "part_master_column_def PK")
    private Long columnDefId;

    @Schema(description = "셀 값 (빈 문자열·null 허용)")
    private String value;
}
