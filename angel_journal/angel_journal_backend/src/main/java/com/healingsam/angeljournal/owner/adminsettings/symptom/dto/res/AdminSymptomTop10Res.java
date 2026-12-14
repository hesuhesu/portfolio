package com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "증상별 Top 10 응답")
public class AdminSymptomTop10Res {

    @Schema(description = "상세 증상명", example = "찰과상")
    private String symptomName;

    @Schema(description = "증상 기록 횟수", example = "150")
    private Integer count;

    @Schema(description = "비율 (전체 증상 대비, %)", example = "12.5")
    private Double ratio;
}
