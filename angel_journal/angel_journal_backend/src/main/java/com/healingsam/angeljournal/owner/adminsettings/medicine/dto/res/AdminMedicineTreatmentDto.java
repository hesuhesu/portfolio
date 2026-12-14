package com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Mapper 조회 결과 DTO
 * treatment_log 기반 집계 데이터
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminMedicineTreatmentDto {

    private Integer patientOid;         // 환자 OID

    private String gender;              // 성별 (M, F)

    private String schoolSub;           // 학교급 (K, E, M, H)

    private Integer treatmentCount;     // 처치 횟수
}
