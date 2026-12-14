package com.healingsam.angeljournal.user.statistics.all.dto.row;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 증상별 통계 조회 결과 행
 * selectSymptomStatistics 매퍼 결과
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SymptomStatisticsRow {

    private Integer schoolOid;       // diary.school_oid
    private String schoolSub;        // diary.school_sub
    private String year;
    private String month;
    private String gender;
    private String flag;             // diary_log.flag (S/W)
    private Integer symptomOid;
    private Integer patientCount;

    // SQL JOIN으로 가져온 증상 정보
    private String symptomName;      // symptom.symptom
    private Integer orderNum;        // symptom.order_num
    private String categoryCode;     // symptom.symp_catecode
}
