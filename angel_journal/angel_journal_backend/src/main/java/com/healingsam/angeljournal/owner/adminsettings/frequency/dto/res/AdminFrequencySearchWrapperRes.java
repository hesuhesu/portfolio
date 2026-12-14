package com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 다빈도 약품현황 검색 응답 Wrapper DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "다빈도 약품현황 검색 응답")
public class AdminFrequencySearchWrapperRes {

    @Schema(description = "약품별 사용 데이터 목록")
    private List<AdminFrequencyMedicineDataRes> medicines;

    @Schema(description = "전체 합계 (성별: M, F, 계)")
    private List<AdminFrequencyGenderDataRes> summary;

    @Schema(description = "학교 수", example = "42")
    private Integer schoolCount;

    @Schema(description = "남학생 수", example = "1250")
    private Integer maleStudentCount;

    @Schema(description = "여학생 수", example = "1180")
    private Integer femaleStudentCount;

    private boolean useGender;
}
