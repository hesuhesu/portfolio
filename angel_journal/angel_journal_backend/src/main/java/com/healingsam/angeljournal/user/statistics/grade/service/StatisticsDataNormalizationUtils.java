package com.healingsam.angeljournal.user.statistics.grade.service;

import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.grade.dto.res.GradeClassRowRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.*;

/**
 * 통계 데이터 정규화 및 변환 유틸리티
 *
 * 학년/반/월별 통계(GradeClassStatistics)와 전체 계통 통계(Statistics) 공통으로 사용하는
 * 데이터 정규화 및 변환 로직을 담당합니다.
 *
 * - 상위 N개 항목 + "기타" 추출
 * - 누락된 월 자동 채우기 (0으로)
 * - 테이블 행의 모든 카테고리/증상 조합 정규화
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class StatisticsDataNormalizationUtils {
    /**
     * 테이블 행의 모든 카테고리 조합 정규화 (Missing data를 0으로 채우기)
     *
     * 기준(GRADE/CLASS/MONTH)별로 생성된 행에 대해, 모든 카테고리 코드를 0으로 초기화한 후
     * 실제 데이터로 덮어씁니다. 이를 통해 응답에서 모든 카테고리가 일관되게 포함됩니다.
     *
     * 예시:
     * - GRADE 기준에서 rowKey="1"(1학년)에 대해
     * - 모든 카테고리(A, B, C, D, E, ..., Z)가 count=0부터 시작
     * - 실제 데이터가 있으면 해당 값으로 덮어쓰기
     *
     * @param rows 기준별로 생성된 응답 행 목록
     * @param categories 전체 증상 카테고리 목록
     * @return 모든 카테고리 조합이 정규화된 행 목록
     */
    public List<GradeClassRowRes> normalizeTableRows(
        List<GradeClassRowRes> rows,
        List<SymptomCategoryRow> categories) {

        for (GradeClassRowRes row : rows) {
            Map<String, Integer> normalizedCounts = new LinkedHashMap<>();

            // 1단계: 모든 카테고리를 0으로 초기화
            for (SymptomCategoryRow category : categories) {
                normalizedCounts.put(category.getCategoryCode(), 0);
            }

            // 2단계: 실제 데이터로 덮어쓰기
            normalizedCounts.putAll(row.getCounts());

            // 3단계: 정규화된 맵으로 교체
            row.setCounts(normalizedCounts);
        }

        return rows;
    }
}
