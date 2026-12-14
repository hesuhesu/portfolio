package com.healingsam.angeljournal.user.survey.dto.req;

import com.healingsam.angeljournal.user.school.enums.SchoolSubType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SurveyReq {

    @Schema(description = "학교oid")
    @NotNull(message = "학교 정보(oid)가 누락되었습니다.")
    private Integer schoolOid;

    @Schema(description = "학교 구분(K, E, M, H)")
    private SchoolSubType schoolSub;

    @Schema(description = "최대 조회 수(최신 기준)")
    private Integer size;
}
