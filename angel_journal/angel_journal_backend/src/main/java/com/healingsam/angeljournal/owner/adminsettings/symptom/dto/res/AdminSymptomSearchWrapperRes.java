package com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "증상별 집계 검색 응답 (테이블1: 학교급별 + 테이블2: 지역별)")
public class AdminSymptomSearchWrapperRes {

    @Schema(description = "테이블1: 학교급별 증상 집계")
    private List<AdminSymptomTargetDataRes> byTarget;

    @Schema(description = "테이블1 합계: 모든 학교급 데이터를 합산한 증상 집계")
    private AdminSymptomTargetDataRes byTargetSummary;

    @Schema(description = "테이블2: 지역별 증상 집계")
    private List<AdminSymptomRegionDataRes> byRegion;

    @Schema(description = "테이블2 합계: 모든 지역 데이터를 합산한 증상 집계")
    private AdminSymptomRegionDataRes byRegionSummary;

    @Schema(description = "학교 수", example = "123")
    private Integer schoolCount;

    @Schema(description = "남학생 수", example = "1500")
    private Integer maleStudentCount;

    @Schema(description = "여학생 수", example = "1300")
    private Integer femaleStudentCount;
}
