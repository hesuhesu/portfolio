package com.healingsam.angeljournal.user.statistics.category.dto.row;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * SQL 조회 결과 행 (Mapper Result)
 *
 * selectStatistics() 쿼리의 결과를 매핑합니다.
 * 기준별로 다른 필드 조합으로 결과를 받습니다:
 * - GRADE: gradeKey, gradeLabel, grade, gender, categoryCode, symptomCode, count
 * - CLASS: classKey, classLabel, grade, gender, categoryCode, symptomCode, count
 * - MONTH: monthKey, monthLabel, null (gender), categoryCode, symptomCode, count
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryStatisticsRow {

    private int female;
    private int male;
    private String rowKey;
    private String rowLabel;
    private int total;
    private String grade;
}
