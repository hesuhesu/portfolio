package com.healingsam.angeljournal.owner.adminsettings.symptom.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "증상 집계 쿼리 원본 DTO")
public class AdminSymptomDiaryLogDto {

    @Schema(description = "환자 OID", example = "1001")
    private Integer patientOid;

    @Schema(description = "성별 (M:남, F:여, U:미상)", example = "M")
    private String gender;

    @Schema(description = "학교급 (K:유치원, E:초등, M:중등, H:고등, null:교직원/산업체)", example = "E")
    private String schoolSub;

    @Schema(description = "지역명", example = "서울특별시")
    private String region;

    @Schema(description = "증상 카테고리 코드 (A~N, HS)", example = "B")
    private String sympCatcode;

    @Schema(description = "증상 횟수", example = "5")
    private Integer symptomCount;
}
