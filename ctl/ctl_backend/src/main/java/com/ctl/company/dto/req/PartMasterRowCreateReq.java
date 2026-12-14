package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PartMasterRowCreateReq {

    @NotEmpty(message = "컬럼 값 목록은 필수입니다.")
    @Valid
    @Schema(description = "컬럼별 값 목록 (columnDefId 기준)")
    private List<PartMasterRowValueItemReq> values;
}
