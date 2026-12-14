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
@Schema(description = "증상 기록이 있는 학생 수 (성별)")
public class SymptomUsageStudentCountRes {

    @Schema(description = "남학생 수", example = "1500")
    private Integer maleCount;

    @Schema(description = "여학생 수", example = "1300")
    private Integer femaleCount;
}
