package com.healingsam.angeljournal.user.survey.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SurveySaveRes {

    @Schema(description = "생성된 설문 oid")
    private Integer surveyOid;
}
