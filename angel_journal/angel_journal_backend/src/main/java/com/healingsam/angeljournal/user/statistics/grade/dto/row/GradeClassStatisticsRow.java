package com.healingsam.angeljournal.user.statistics.grade.dto.row;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * SQL 조회 결과 행 (Mapper Result)
 *
 * selectGradeClassStatistics() 쿼리의 결과를 매핑합니다.
 * 기준별로 다른 필드 조합으로 결과를 받습니다:
 * - GRADE: gradeKey, gradeLabelm year, month, categoryName, symptomName, gender, visitCount
 * - CLASS: classKey, classLabel, year, month, categoryName, symptomName, gender, visitCount
 * - MONTH: monthKey, monthLabel, categoryName, symptomName, gender, visitCount
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GradeClassStatisticsRow {

    // 학년별
    private String gradeKey;
    private String gradeLabel;

    // 반별
    private String classKey;
    private String classLabel;

    // 월별
    private String monthKey;
    private String monthLabel;

    // 공통
    private Integer schoolOid;
    private String schoolSub;
    private String year;
    private String month;
    private String categoryCode;
    private String categoryName;
    private String symptomName;
    private String gender;           // M, F, null
    private String flag;             // S, W, ES, EP
    private Integer visitCount;
}
