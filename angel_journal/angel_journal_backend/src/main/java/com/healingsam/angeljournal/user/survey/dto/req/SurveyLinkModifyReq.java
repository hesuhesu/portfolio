package com.healingsam.angeljournal.user.survey.dto.req;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SurveyLinkModifyReq {

    @Schema(hidden = true)
    private Integer oid;

    @NotNull
    private Integer schoolOid;

    @Schema(description = "새 링크(UUID)")
    @NotNull(message = "링크(UUID)가 누락되었습니다")
    private String link;
}
