package com.healingsam.angeljournal.user.domain;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.core.type.TypeReference;
import com.healingsam.angeljournal.common.enums.YN;
import com.healingsam.angeljournal.common.utils.MapperUtils;
import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurvey2Res;
import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurveyRes;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import java.util.Map;
import lombok.*;

import java.time.*;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class AdminMedicalSurvey {

    private Integer oid;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    private String usingDetail;

    @JsonProperty(value = "no1_use_yn")
    private YN no1UseYn;

    @JsonProperty(value = "no2_use_yn")
    private YN no2UseYn;

    @JsonProperty(value = "no3_use_yn")
    private YN no3UseYn;

    @JsonProperty(value = "no4_use_yn")
    private YN no4UseYn;

    @JsonProperty(value = "no5_use_yn")
    private YN no5UseYn;

    @JsonProperty(value = "no6_use_yn")
    private YN no6UseYn;

    public AdminMedicalSurvey2Res toDTO() {
        return AdminMedicalSurvey2Res.builder()
            .oid(this.oid)
            .registDt(this.registDt)
            .updateDt(this.updateDt)
            .schoolOid(this.schoolOid)
            .usingDetail(MapperUtils.toObject(this.usingDetail,
                new TypeReference<Map<String, List<Map<String, YN>>>>() {
                }))
            .no1UseYn(this.no1UseYn)
            .no2UseYn(this.no2UseYn)
            .no3UseYn(this.no3UseYn)
            .no4UseYn(this.no4UseYn)
            .no5UseYn(this.no5UseYn)
            .no6UseYn(this.no6UseYn)
            .build();
    }
}