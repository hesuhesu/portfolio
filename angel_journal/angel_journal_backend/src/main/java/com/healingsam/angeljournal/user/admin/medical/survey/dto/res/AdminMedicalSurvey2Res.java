package com.healingsam.angeljournal.user.admin.medical.survey.dto.res;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.healingsam.angeljournal.common.enums.YN;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor(access = AccessLevel.PROTECTED)
@Builder
public class AdminMedicalSurvey2Res {

    @Schema(description = "oid")
    private Integer oid;

    @Schema(description = "전학년 사용 여부 정보")
    private Map<String, List<Map<String, YN>>> usingDetail;

    @Schema(description = "생성 일시")
    private LocalDateTime registDt;

    @Schema(description = "수정 일시")
    private LocalDateTime updateDt;

    @Schema(description = "학교 oid")
    private Integer schoolOid;

    @Schema(description = "1번 문항 사용 여부")
    @JsonProperty(value = "no1UseYn")
    private YN no1UseYn;

    @Schema(description = "2번 문항 사용 여부")
    @JsonProperty(value = "no2UseYn")
    private YN no2UseYn;

    @Schema(description = "3번 문항 사용 여부")
    @JsonProperty(value = "no3UseYn")
    private YN no3UseYn;

    @Schema(description = "4번 문항 사용 여부")
    @JsonProperty(value = "no4UseYn")
    private YN no4UseYn;

    @Schema(description = "5번 문항 사용 여부")
    @JsonProperty(value = "no5UseYn")
    private YN no5UseYn;

    @Schema(description = "6번 문항 사용 여부")
    @JsonProperty(value = "no6UseYn")
    private YN no6UseYn;
}