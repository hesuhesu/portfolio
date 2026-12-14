package com.healingsam.angeljournal.user.admin.medical.survey.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminMedicalSurveyPostRes {

    @Schema(description = "문진표 질문관리 oid")
    private Integer oid;
    @Schema(description = "학교 oid")
    private Integer schoolOid;
}
