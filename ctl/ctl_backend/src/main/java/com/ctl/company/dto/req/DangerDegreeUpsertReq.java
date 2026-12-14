package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class DangerDegreeUpsertReq {

    @NotEmpty(message = "위험도 등급 목록은 필수입니다.")
    @Size(min = 4, max = 4, message = "위험도 등급은 D0~D3 총 4건이어야 합니다.")
    @Valid
    @Schema(description = "D0~D3 위험도 등급 설정 목록")
    private List<DangerDegreeUpsertItemReq> items;
}
