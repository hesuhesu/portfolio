package com.healingsam.angeljournal.user.admin.medical.survey.dto.req;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.enums.YND;
import com.healingsam.angeljournal.user.domain.AdminMedicalSurvey;
import com.healingsam.angeljournal.user.domain.AdminMedicalSurveyOption;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;
import java.util.Map;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AdminMedicalSurveyModifyReq {

    @Schema(hidden = true)
    private Integer oid;

    @Schema(description = "학교 oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "전학년 사용 여부 정보", example = "{'H': [ '1': 'Y', '2': 'N' ], 'M': [ '1': 'Y', ... }")
    @NotNull
    private Map<String, List<Map<String, YN>>> usingDetail;


    @Schema(description = "1번 문항 사용 여부")
    @NotNull
    private YN no1UseYn;

    @Schema(description = "2번 문항 사용 여부")
    @NotNull
    private YN no2UseYn;

    @Schema(description = "3번 문항 사용 여부")
    @NotNull
    private YN no3UseYn;

    @Schema(description = "4번 문항 사용 여부")
    @NotNull
    private YN no4UseYn;

    @Schema(description = "5번 문항 사용 여부")
    @NotNull
    private YN no5UseYn;

    @Schema(description = "6번 문항 사용 여부")
    @NotNull
    private YN no6UseYn;
}
