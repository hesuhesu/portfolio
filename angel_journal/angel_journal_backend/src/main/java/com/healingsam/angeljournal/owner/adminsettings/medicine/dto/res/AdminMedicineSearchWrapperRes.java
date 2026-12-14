package com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res;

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
@Schema(description = "전국 약품별 이용현황 검색 전체 응답")
public class AdminMedicineSearchWrapperRes {

    @Schema(description = "통계 데이터 (대상별 그룹화)")
    private List<AdminMedicineTargetGroupRes> data;

    @Schema(description = "합계 (남/여/계)")
    private List<AdminMedicineGenderDataRes> summary;

    @Schema(description = "학교수 (약품 투여 기록 기준)", example = "10")
    private Integer schoolCount;

    @Schema(description = "학생수(남) (약품 투여 기록 기준)", example = "45")
    private Integer maleStudentCount;

    @Schema(description = "학생수(여) (약품 투여 기록 기준)", example = "38")
    private Integer femaleStudentCount;

    private boolean useGender;
}
