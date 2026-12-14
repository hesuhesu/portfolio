package com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "약품별 이용현황 - 개별 행 데이터")
public class AdminMedicineGenderDataRes {

    @Schema(description = "성별 (M=남, F=여, 계=전체)", example = "M")
    private String gender;

    @Schema(description = "학생수 (해당 약품을 투여받은 고유 학생 수)", example = "25")
    private Integer studentCount;

    @Schema(description = "사용횟수 (약품 투여 횟수)", example = "45")
    private Integer usageCount;
}
