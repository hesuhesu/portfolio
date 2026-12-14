package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 기본 처치 통계 (내부용 DTO)
 * treat_cd별 학교급별 횟수
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BasicTreatmentStatDto {
    private String schoolSub;
    private String treatCd;
    private Integer count;
}
