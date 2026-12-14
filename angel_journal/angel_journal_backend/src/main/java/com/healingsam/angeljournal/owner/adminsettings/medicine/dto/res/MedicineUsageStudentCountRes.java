package com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 약품 투여 학생 수를 성별로 조회한 결과
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicineUsageStudentCountRes {

    private Integer maleCount;      // 남학생 수

    private Integer femaleCount;    // 여학생 수
}
