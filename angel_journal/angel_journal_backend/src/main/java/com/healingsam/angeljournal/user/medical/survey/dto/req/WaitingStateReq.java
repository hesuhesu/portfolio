package com.healingsam.angeljournal.user.medical.survey.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class WaitingStateReq {

    @Schema(description = "진료 상태 값(0: 진료 전, 1: 진료 중, 2: 진료 종료)")
    @Min(0)
    @Max(2)
    @NotNull(message = "진료 상태 정보를 입력해주세요.")
    private int state;
}
