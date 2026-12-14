package com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

/**
 * 내부 집계용 DTO (API 응답으로 사용되지 않음)
 * 대상별/성별로 집계된 통계 데이터
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminMedicineSearchRes {

    private String targetType;      // 대상명 (유치원, 초등, ...)

    private String gender;          // 성별 (M, F, 계)

    private Integer studentCount;   // 학생 수

    private Integer usageCount;     // 사용 횟수 (총합)
}
