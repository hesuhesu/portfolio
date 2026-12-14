package com.material.team.dto.req;

import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SetTeamReq {

    @Hidden
    private Long teamId;

    @Schema(description = "사이트 ID")
    @NotNull(message = "현장 ID를 입력해주세요.")
    private Long siteId;

    @Schema(description = "팀명")
    @NotBlank(message = "팀명을 입력해주세요.")
    private String teamName;

    @Schema(description = "비고")
    private String description;

    @Schema(description = "디폴트 여부")
    private Boolean isDefault = false;
}

