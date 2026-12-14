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
public class PartMasterColumnCreateReq {

    @NotEmpty(message = "추가할 컬럼 목록은 필수입니다.")
    @Valid
    @Schema(description = "추가할 컬럼 정의 목록")
    private List<PartMasterColumnCreateItemReq> columns;
}
