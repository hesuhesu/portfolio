package com.healingsam.angeljournal.user.statistics.all.dto.row;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 증상 카테고리 조회 결과 행
 * selectSymptomCategories 매퍼 결과
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SymptomCategoryRow {

    private String categoryCode;
    private String categoryName;
}
