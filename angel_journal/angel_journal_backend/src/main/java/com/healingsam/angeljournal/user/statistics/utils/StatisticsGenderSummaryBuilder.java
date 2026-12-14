package com.healingsam.angeljournal.user.statistics.utils;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.*;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 통계 모듈 성별 요약 행 생성 빌더
 *
 * <p>hospital, grade 모듈의 buildGenderSummaryRows() 로직을 공통화합니다.
 *
 * <p>패턴:
 * <ol>
 *   <li>genderIncluded 체크 (true이면 M/F/ALL 3줄, false이면 ALL 1줄)</li>
 *   <li>gender별(M/F/null) 그룹핑</li>
 *   <li>M 행 생성 (있으면)</li>
 *   <li>F 행 생성 (있으면)</li>
 *   <li>ALL 행 생성 (전체 합산)</li>
 *   <li>각 행은 모든 카테고리를 0으로 초기화 후 합산 (Missing data 채우기)</li>
 * </ol>
 *
 * @since 2025-11-20
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class StatisticsGenderSummaryBuilder {

    /**
     * 성별 요약 행 생성
     *
     * <p>genderIncluded=true이면 M/F/ALL 3줄, false이면 ALL 1줄만 생성합니다.
     *
     * @param rawData 원천 데이터 (gender 필드 포함)
     * @param categories 카테고리 목록 (모든 카테고리를 0으로 초기화할 때 사용)
     * @param genderIncluded 성별 포함 여부
     * @param countExtractor 데이터에서 count 추출 함수 (row → count)
     * @param categoryCodeExtractor 데이터에서 카테고리 코드 추출 함수 (row → categoryCode)
     * @param genderExtractor 데이터에서 성별 추출 함수 (row → gender)
     * @param rowCreator 행 생성 함수 (rowKey, rowLabel, total, counts → RowRes)
     * @param <T> 원천 데이터 타입 (예: HospitalTransferStatisticsRow)
     * @param <C> 카테고리 타입 (예: TransferReasonRow, SymptomCategoryRow)
     * @param <R> 응답 행 타입 (예: HospitalTransferRowRes, GradeClassRowRes)
     * @return 성별 요약 행 목록 (M, F, ALL 또는 ALL만)
     */
    public <T, C, R> List<R> buildGenderSummaryRows(
        List<T> rawData,
        List<C> categories,
        Boolean genderIncluded,
        Function<T, Integer> countExtractor,
        Function<T, String> categoryCodeExtractor,
        Function<T, String> genderExtractor,
        Function<C, String> categoryCodeFromCategoryExtractor,
        RowCreator<T, C, R> rowCreator) {

        List<R> summaryRows = new ArrayList<>();

        // genderIncluded=true → M/F/ALL 3줄
        // genderIncluded=false or null → ALL 1줄만
        if (Boolean.TRUE.equals(genderIncluded)) {
            Map<String, List<T>> genderGrouped = rawData.stream()
                .collect(Collectors.groupingBy(row -> {
                    String gender = genderExtractor.apply(row);
                    return gender != null ? gender : "null";
                }));

            if (genderGrouped.containsKey("M")) {
                summaryRows.add(rowCreator.createRow(
                    "M",
                    "남자",
                    genderGrouped.get("M"),
                    categories,
                    countExtractor,
                    categoryCodeExtractor,
                    categoryCodeFromCategoryExtractor
                ));
            }

            if (genderGrouped.containsKey("F")) {
                summaryRows.add(rowCreator.createRow(
                    "F",
                    "여자",
                    genderGrouped.get("F"),
                    categories,
                    countExtractor,
                    categoryCodeExtractor,
                    categoryCodeFromCategoryExtractor
                ));
            }
        }

        // ALL 행은 항상 포함 (모든 데이터 합산)
        summaryRows.add(rowCreator.createRow(
            "ALL",
            "전체",
            rawData,
            categories,
            countExtractor,
            categoryCodeExtractor,
            categoryCodeFromCategoryExtractor
        ));

        return summaryRows;
    }

    /**
     * 행 생성 전략 인터페이스
     *
     * <p>각 Service에서 이 인터페이스를 구현하여 자신의 DTO 타입에 맞는 행을 생성합니다.
     *
     * @param <T> 원천 데이터 타입
     * @param <C> 카테고리 타입
     * @param <R> 응답 행 타입
     */
    @FunctionalInterface
    public interface RowCreator<T, C, R> {
        /**
         * 단일 성별 요약 행 생성
         *
         * @param genderKey 성별 키 (M/F/ALL)
         * @param genderLabel 성별 라벨 (남자/여자/전체)
         * @param data 해당 성별의 데이터 목록
         * @param categories 카테고리 목록
         * @param countExtractor count 추출 함수
         * @param categoryCodeExtractor 카테고리 코드 추출 함수
         * @param categoryCodeFromCategoryExtractor 카테고리 객체에서 코드 추출 함수
         * @return 생성된 행
         */
        R createRow(
            String genderKey,
            String genderLabel,
            List<T> data,
            List<C> categories,
            Function<T, Integer> countExtractor,
            Function<T, String> categoryCodeExtractor,
            Function<C, String> categoryCodeFromCategoryExtractor
        );
    }
}
