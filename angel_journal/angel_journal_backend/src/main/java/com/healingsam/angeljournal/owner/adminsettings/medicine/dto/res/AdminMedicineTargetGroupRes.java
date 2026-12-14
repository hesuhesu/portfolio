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
@Schema(description = "약품별 이용현황 - 대상별 그룹")
public class AdminMedicineTargetGroupRes {

    @Schema(description = "대상명 (유치원, 초등, 중등, 고등, 특수반, 교직원, 산업체, 요양호)", example = "초등")
    private String targetType;

    @Schema(description = "대상 내 학년/성별 데이터")
    private List<AdminMedicineGenderDataRes> data;
}
