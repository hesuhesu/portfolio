package com.ctl.company.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RuleRiskWeightBatchUpdateReq {

    @NotEmpty(message = "수정할 룰 목록은 필수입니다.")
    @Valid
    @Schema(description = "Risk Score·가중치 수정 대상 목록")
    private List<RuleRiskWeightUpdateItemReq> items;
}
