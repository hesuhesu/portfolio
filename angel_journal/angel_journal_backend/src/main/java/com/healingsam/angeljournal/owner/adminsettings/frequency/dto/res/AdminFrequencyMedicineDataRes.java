package com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

/**
 * 약품별 사용 데이터 응답 DTO
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "약품별 사용 데이터")
public class AdminFrequencyMedicineDataRes {

    @Schema(description = "약품명", example = "타이레놀")
    private String drugName;

    @Schema(description = "성별별 데이터 (M, F, 계)")
    private List<AdminFrequencyGenderDataRes> data;
}
