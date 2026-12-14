package com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 의약품 처치 통계 (내부용 DTO)
 * 의약품별 학교급별 횟수
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicineStatDto {
    private String schoolSub;
    private Integer medicineOid;
    private Integer count;
}
