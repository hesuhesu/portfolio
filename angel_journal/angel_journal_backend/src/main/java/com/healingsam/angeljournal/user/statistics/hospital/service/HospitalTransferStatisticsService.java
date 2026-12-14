package com.healingsam.angeljournal.user.statistics.hospital.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.SchoolUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.statistics.all.dto.req.StatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.all.dto.res.StatisticRowRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.StatisticsSearchWrapperRes;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import com.healingsam.angeljournal.user.statistics.common.enums.GenderFilter;
import com.healingsam.angeljournal.user.statistics.common.enums.TransferType;
import com.healingsam.angeljournal.user.statistics.common.enums.WorkerInclude;
import com.healingsam.angeljournal.user.statistics.hospital.dto.req.HospitalTransferStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferRowRes;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferStatisticsWrapperRes;
import com.healingsam.angeljournal.user.statistics.hospital.dto.row.HospitalTransferStatisticsRow;
import com.healingsam.angeljournal.user.statistics.hospital.dto.row.TransferReasonRow;
import com.healingsam.angeljournal.user.statistics.hospital.mapper.HospitalTransferStatisticsMapper;
import com.healingsam.angeljournal.user.statistics.utils.StatisticsAuthorizationUtils;
import com.healingsam.angeljournal.user.statistics.utils.StatisticsGenderSummaryBuilder;
import com.healingsam.angeljournal.user.statistics.utils.StatisticsGradeSubtotalUtils;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 병원 이송 통계 Service
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class HospitalTransferStatisticsService {

    private final HospitalTransferStatisticsMapper hospitalTransferStatisticsMapper;
    private final MemberSchoolMapper memberSchoolMapper;
    private final AuthUtils authUtils;
    private final StatisticsAuthorizationUtils statisticsAuthorizationUtils;
    private final StatisticsGenderSummaryBuilder genderSummaryBuilder;
    private final FileUtils fileUtils;
    private final SchoolMapper schoolMapper;

    /**
     * 병원 이송 통계 조회 (메인 플로우)
     * <p>
     * aggregationBasis별로 다른 필터 파라미터가 적용됩니다: - GRADE: genderIncluded로 요약 행 생성 - CLASS: gender로 데이터
     * 필터링 - MONTH: gender + includeWorker로 필터링
     *
     * @param ao      인증 정보
     * @param request 조회 요청 정보
     * @return 병원 이송 통계 응답
     */
    public HospitalTransferStatisticsWrapperRes findHospitalTransferStatistics(
        JwtAuthenticationFilter.AuthenticationObject ao,
        HospitalTransferStatisticsSearchReq request) {

        // 1. 권한 체크 및 학교 필터링
//        Integer allowedSchoolOid = statisticsAuthorizationUtils.validateAndGetSchoolOid(
//            request.getSchoolOid(),
//            ao,
//            authUtils,
//            memberSchoolMapper
//        );
        request.setSchoolOid(request.getSchoolOid());

        log.debug("Hospital transfer statistics - basis: {}, gender: {}, worker: {}",
            request.getAggregationBasis(),
            request.getGenderForClassOrMonth(),
            request.isIncludeWorkerForMonth());

        // 2. 이송 사유 카테고리 로드
        List<TransferReasonRow> categories =
            hospitalTransferStatisticsMapper.selectTransferReasonCategories();

        // 3. 원천 데이터 조회 (필터 파라미터 적용)
        List<HospitalTransferStatisticsRow> rawData =
            hospitalTransferStatisticsMapper.selectHospitalTransferStatistics(request);

        // 4. 기준별 테이블 행 생성
        List<HospitalTransferRowRes> rows =
            buildTableRows(rawData, request, categories);

        // 5. 기준별로 다른 로직을 사용하여 요약 행 생성
        List<HospitalTransferRowRes> rowSummary = buildRowSummary(
            rawData, request, categories
        );

        return HospitalTransferStatisticsWrapperRes.builder()
            .categories(categories)
            .rows(rows)
            .rowSummary(rowSummary)
            .build();
    }

    /**
     * 기준별로 다른 로직을 사용하여 요약 행 생성
     * <p>
     * GRADE: genderIncluded이 true일 때만 M/F/ALL 3줄, false일 때는 ALL 1줄만 CLASS: gender 필터링되어 있으므로 ALL
     * 1줄만 생성 MONTH: gender 필터링되어 있으므로 ALL 1줄만 생성
     */
    private List<HospitalTransferRowRes> buildRowSummary(
        List<HospitalTransferStatisticsRow> rawData,
        HospitalTransferStatisticsSearchReq request,
        List<TransferReasonRow> categories) {

        return switch (request.getAggregationBasis()) {
            case GRADE -> {
                // GRADE: genderIncluded이 true일 때만 M/F/ALL 3줄
                if (request.getGenderIncludedForGrade()) {
                    List<HospitalTransferRowRes> summaryRows =
                        genderSummaryBuilder.buildGenderSummaryRows(
                            rawData,
                            categories,
                            true,  // Include gender summary
                            HospitalTransferStatisticsRow::getTransferCount,
                            HospitalTransferStatisticsRow::getTransferReasonCode,
                            HospitalTransferStatisticsRow::getGender,
                            TransferReasonRow::getReasonCode,
                            this::createGenderSummaryRow
                        );
                    // ✅ v2.0: 누락된 성별 행 채우기 (M, F, ALL 모두 포함)
                    yield ensureGenderCompletion(summaryRows, categories);
                } else {
                    // genderIncluded=false일 때는 ALL 행만
                    yield buildAllOnlySummary(rawData, categories);
                }
            }
            case CLASS -> {
                // CLASS: gender 필터링되어 있으므로 ALL 1줄만
                yield buildAllOnlySummary(rawData, categories);
            }
            case MONTH -> {
                // MONTH: gender 필터링되어 있으므로 ALL 1줄만
                // (includeWorker는 이미 SQL에서 처리됨)
                yield buildAllOnlySummary(rawData, categories);
            }
        };
    }

    /**
     * ALL 행만 생성 (단순 총합)
     */
    private List<HospitalTransferRowRes> buildAllOnlySummary(
        List<HospitalTransferStatisticsRow> rawData,
        List<TransferReasonRow> categories) {

        Map<String, Integer> reasonTotals = new LinkedHashMap<>();
        for (TransferReasonRow category : categories) {
            reasonTotals.put(category.getReasonCode(), 0);
        }

        int total = 0;
        for (HospitalTransferStatisticsRow row : rawData) {
            String reasonCode = row.getTransferReasonCode();
            int count = row.getTransferCount();
            total += count;
            reasonTotals.put(reasonCode, reasonTotals.getOrDefault(reasonCode, 0) + count);
        }

        return List.of(HospitalTransferRowRes.builder()
            .rowKey("ALL")
            .rowLabel("전체")
            .total(total)
            .counts(new LinkedHashMap<>(reasonTotals))
            .build());
    }

    /**
     * v2.0: 성별 완전성 보장 (M, F, ALL 모두 포함)
     * <p>
     * genderIncluded=true일 때, 데이터베이스에 특정 성별 데이터가 없으면 해당 성별 행을 생성하지 않는 문제를 해결합니다. M, F, ALL 행이 항상
     * 존재하도록 보장합니다.
     *
     * @param summaryRows 성별 요약 행 (불완전할 수 있음)
     * @param categories  이송 사유 카테고리 목록
     * @return M, F, ALL이 모두 포함된 완전한 요약 행 목록
     */
    private List<HospitalTransferRowRes> ensureGenderCompletion(
        List<HospitalTransferRowRes> summaryRows,
        List<TransferReasonRow> categories) {

        // 1. 누락된 성별 행을 위한 0 카운트 템플릿 생성
        Map<String, Integer> zeroCountsTemplate = new LinkedHashMap<>();
        for (TransferReasonRow category : categories) {
            zeroCountsTemplate.put(category.getReasonCode(), 0);
        }

        // 2. 현재 존재하는 성별 추적
        Set<String> presentGenders = summaryRows.stream()
            .map(HospitalTransferRowRes::getRowKey)
            .collect(Collectors.toSet());

        // 3. 결과 리스트 준비
        List<HospitalTransferRowRes> completeRows = new ArrayList<>(summaryRows);

        // 4. M (남자)이 없으면 추가
        if (!presentGenders.contains("M")) {
            completeRows.add(HospitalTransferRowRes.builder()
                .rowKey("M")
                .rowLabel("남자")
                .total(0)
                .counts(new LinkedHashMap<>(zeroCountsTemplate))
                .build());
        }

        // 5. F (여자)이 없으면 추가
        if (!presentGenders.contains("F")) {
            completeRows.add(HospitalTransferRowRes.builder()
                .rowKey("F")
                .rowLabel("여자")
                .total(0)
                .counts(new LinkedHashMap<>(zeroCountsTemplate))
                .build());
        }

        // 6. ALL (전체)이 없으면 추가 (일반적으로는 항상 있음)
        if (!presentGenders.contains("ALL")) {
            completeRows.add(HospitalTransferRowRes.builder()
                .rowKey("ALL")
                .rowLabel("전체")
                .total(0)
                .counts(new LinkedHashMap<>(zeroCountsTemplate))
                .build());
        }

        // 7. 성별 순서 정렬: M → F → ALL
        return completeRows.stream()
            .sorted((a, b) -> {
                Map<String, Integer> genderOrder = Map.of("M", 0, "F", 1, "ALL", 2);
                Integer orderA = genderOrder.getOrDefault(a.getRowKey(), 999);
                Integer orderB = genderOrder.getOrDefault(b.getRowKey(), 999);
                return orderA.compareTo(orderB);
            })
            .collect(Collectors.toList());
    }

    /**
     * v2.0: rows에서 누락된 성별 행 채우기 (GRADE + genderIncluded=true만 적용)
     * <p>
     * 각 학년마다 M, F, ALL이 모두 포함되도록 보장합니다. 예: 1-M, 1-F, 1-ALL, 2-M, 2-F, 2-ALL, ...
     *
     * @param rows       현재 rows (불완전할 수 있음)
     * @param categories 이송 사유 카테고리 목록
     * @return 모든 학년-성별 조합을 포함한 완전한 rows
     */
    private List<HospitalTransferRowRes> ensureRowGenderCompletion(
        List<HospitalTransferRowRes> rows,
        List<TransferReasonRow> categories) {

        // 1. 누락된 성별 행을 위한 0 카운트 템플릿 생성
        Map<String, Integer> zeroCountsTemplate = new LinkedHashMap<>();
        for (TransferReasonRow category : categories) {
            zeroCountsTemplate.put(category.getReasonCode(), 0);
        }

        // 2. 현재 행들을 학년별로 그룹화하고 성별 추적
        Map<String, Map<String, HospitalTransferRowRes>> gradeGenderMap = new LinkedHashMap<>();

        for (HospitalTransferRowRes row : rows) {
            String rowKey = row.getRowKey();  // "1-M", "2-F" 등
            if (rowKey == null || !rowKey.contains("-")) {
                continue;
            }

            // "1-M" → ["1", "M"] 분리
            String[] parts = rowKey.split("-");
            if (parts.length < 2) {
                continue;
            }

            String grade = parts[0];
            String gender = parts[1];

            // 학년별 성별 행 저장
            gradeGenderMap.putIfAbsent(grade, new LinkedHashMap<>());
            gradeGenderMap.get(grade).put(gender, row);
        }

        // 3. 결과 리스트 준비
        List<HospitalTransferRowRes> completeRows = new ArrayList<>();

        // 4. 각 학년별로 M, F, ALL을 순서대로 추가
        for (Map.Entry<String, Map<String, HospitalTransferRowRes>> gradeEntry : gradeGenderMap.entrySet()) {
            String grade = gradeEntry.getKey();
            Map<String, HospitalTransferRowRes> genderRows = gradeEntry.getValue();

            // M (남자)
            if (genderRows.containsKey("M")) {
                completeRows.add(genderRows.get("M"));
            } else {
                completeRows.add(HospitalTransferRowRes.builder()
                    .rowKey(grade + "-M")
                    .rowLabel(grade + "학년 남자")
                    .total(0)
                    .counts(new LinkedHashMap<>(zeroCountsTemplate))
                    .build());
            }

            // F (여자)
            if (genderRows.containsKey("F")) {
                completeRows.add(genderRows.get("F"));
            } else {
                completeRows.add(HospitalTransferRowRes.builder()
                    .rowKey(grade + "-F")
                    .rowLabel(grade + "학년 여자")
                    .total(0)
                    .counts(new LinkedHashMap<>(zeroCountsTemplate))
                    .build());
            }

            // ALL (계)
            if (genderRows.containsKey("ALL")) {
                completeRows.add(genderRows.get("ALL"));
            } else {
                // ALL은 수동으로 계산해야 함
                Map<String, Integer> allCounts = new LinkedHashMap<>();
                for (TransferReasonRow category : categories) {
                    allCounts.put(category.getReasonCode(), 0);
                }

                int allTotal = 0;
                for (HospitalTransferRowRes genderRow : genderRows.values()) {
                    if (!"ALL".equals(genderRow.getRowKey())) {  // ALL 행 제외
                        allTotal += genderRow.getTotal();
                        genderRow.getCounts().forEach((code, count) ->
                            allCounts.merge(code, count, Integer::sum)
                        );
                    }
                }

                completeRows.add(HospitalTransferRowRes.builder()
                    .rowKey(grade + "-ALL")
                    .rowLabel(grade + "학년 계")
                    .total(allTotal)
                    .counts(allCounts)
                    .build());
            }
        }

        return completeRows;
    }

    /**
     * 기준별 테이블 행 생성
     * <p>
     * v2.0: GRADE + genderIncluded=true일 때 성별로도 분리
     *
     * @param rawData    원천 데이터
     * @param request    조회 요청
     * @param categories 카테고리 목록
     * @return 기준별 집계 행 목록
     */
    private List<HospitalTransferRowRes> buildTableRows(
        List<HospitalTransferStatisticsRow> rawData,
        HospitalTransferStatisticsSearchReq request,
        List<TransferReasonRow> categories) {

        if (rawData == null || rawData.isEmpty()) {
            return new ArrayList<>();
        }

        // 기준별 그룹핑 키 추출
        String groupingKey = getGroupingKey(request.getAggregationBasis());

        // v2.0: GRADE + genderIncluded=true일 때, 성별도 함께 그룹핑
        boolean includeGenderInGrouping =
            request.getAggregationBasis() == AggregationBasis.GRADE &&
                request.getGenderIncludedForGrade();

        // 기준별 그룹핑 (LinkedHashMap으로 삽입 순서 유지)
        Map<String, List<HospitalTransferStatisticsRow>> grouped = rawData.stream()
            .collect(Collectors.groupingBy(
                row -> extractGroupKey(row, groupingKey, includeGenderInGrouping),
                LinkedHashMap::new,
                Collectors.toList()
            ));

        // MONTH 기준일 때만 모든 월 채우기 (fillMissingMonths 적용)
        if (request.getAggregationBasis() == AggregationBasis.MONTH) {
            // 실제 데이터가 있는 월 추적
            Set<String> actualMonths = new HashSet<>(grouped.keySet());

            // 시작 월과 종료 월을 YYYYMM 형식으로 변환
            String startYearMonth = request.getStartDate().substring(0, 6);  // YYYYMMDD → YYYYMM
            String endYearMonth = request.getEndDate().substring(0, 6);      // YYYYMMDD → YYYYMM

            // 전체 월 범위 생성 (e.g., ["2024-01", "2024-02", ...] YYYY-MM 형식)
            List<String> allYearMonths = DateUtils.getYearMonthRangeInclusive(startYearMonth,
                endYearMonth);

            // 누락된 월 데이터 채우기
            fillMissingMonths(grouped, allYearMonths, actualMonths, categories);
        }

        List<HospitalTransferRowRes> rows = new ArrayList<>();

        for (Map.Entry<String, List<HospitalTransferStatisticsRow>> entry : grouped.entrySet()) {
            String key = entry.getKey();
            List<HospitalTransferStatisticsRow> data = entry.getValue();

            // rowLabel 추출 (v2.0: 성별 포함 여부 전달)
            HospitalTransferStatisticsRow firstRow = data.get(0);
            String rowLabel = extractRowLabel(firstRow, request.getAggregationBasis(),
                includeGenderInGrouping);

            // 1단계: 모든 카테고리를 0으로 초기화
            Map<String, Integer> reasonTotals = new LinkedHashMap<>();
            for (TransferReasonRow category : categories) {
                reasonTotals.put(category.getReasonCode(), 0);
            }

            // 2단계: reasonCode별 카운트 합산
            int total = 0;
            for (HospitalTransferStatisticsRow row : data) {
                String reasonCode = row.getTransferReasonCode();
                int count = row.getTransferCount();
                total += count;

                reasonTotals.put(reasonCode,
                    reasonTotals.getOrDefault(reasonCode, 0) + count);
            }

            Map<String, Integer> counts = new LinkedHashMap<>(reasonTotals);

            rows.add(HospitalTransferRowRes.builder()
                .rowKey(key)
                .rowLabel(rowLabel)
                .total(total)
                .counts(counts)
                .build());
        }

        // v2.0: GRADE + genderIncluded=true일 때, rows에도 누락된 성별 행 채우기
        if (includeGenderInGrouping) {
            rows = ensureRowGenderCompletion(rows, categories);
        }

        // 기준별로 정렬 (v2.0: 성별 포함 여부 전달)
        sortRowsByBasis(rows, request.getAggregationBasis(), includeGenderInGrouping);

        // ✅ CLASS 기준일 때만 학년 합계 행 삽입
        if (request.getAggregationBasis() == AggregationBasis.CLASS) {
            rows = insertGradeSubtotalRows(rows, categories);
        }

        return rows;
    }

    /**
     * 학년 합계 행 삽입
     *
     * <p>CLASS 기준일 때 학년이 바뀌는 순간 이전 학년의 모든 반 데이터를 합산하여 합계 행을 삽입합니다.
     * 예: 1-1, 1-2, [1-sum], 2-1, 2-2, [2-sum]
     *
     * @param rows       정렬된 rows 리스트 (학년-반 순서)
     * @param categories 이송 사유 카테고리 목록
     * @return 학년 합계 행이 삽입된 rows 리스트
     */
    private List<HospitalTransferRowRes> insertGradeSubtotalRows(
        List<HospitalTransferRowRes> rows,
        List<TransferReasonRow> categories) {

        if (rows.isEmpty()) {
            return rows;
        }

        List<HospitalTransferRowRes> result = new ArrayList<>();
        List<HospitalTransferRowRes> currentGradeRows = new ArrayList<>();
        String currentGrade = null;

        for (HospitalTransferRowRes row : rows) {
            String rowKey = row.getRowKey();
            // ✅ 공통 유틸리티 사용
            String grade = StatisticsGradeSubtotalUtils.extractGradeFromClassKey(rowKey);

            // 학년이 바뀌었고, 이전 학년 데이터가 있으면 합계 행 생성 및 삽입
            // ✅ 공통 유틸리티 사용
            if (StatisticsGradeSubtotalUtils.isGradeChanged(currentGrade, grade)
                && !currentGradeRows.isEmpty()) {
                result.addAll(currentGradeRows);
                result.add(createGradeSubtotalRow(currentGrade, currentGradeRows, categories));
                currentGradeRows.clear();
            }

            currentGrade = grade;
            currentGradeRows.add(row);
        }

        // 마지막 학년 처리
        if (!currentGradeRows.isEmpty()) {
            result.addAll(currentGradeRows);
            result.add(createGradeSubtotalRow(currentGrade, currentGradeRows, categories));
        }

        return result;
    }

    /**
     * 단일 학년 합계 행 생성
     *
     * @param grade      학년 ("1", "2", etc)
     * @param gradeRows  해당 학년의 모든 반 데이터
     * @param categories 이송 사유 카테고리 목록
     * @return 학년 합계 행
     */
    private HospitalTransferRowRes createGradeSubtotalRow(
        String grade,
        List<HospitalTransferRowRes> gradeRows,
        List<TransferReasonRow> categories) {

        // 1단계: 모든 카테고리를 0으로 초기화
        Map<String, Integer> reasonSums = new LinkedHashMap<>();
        for (TransferReasonRow category : categories) {
            reasonSums.put(category.getReasonCode(), 0);
        }

        // 2단계: 해당 학년의 모든 반 데이터 합산
        int totalSum = 0;
        for (HospitalTransferRowRes row : gradeRows) {
            totalSum += row.getTotal();
            row.getCounts().forEach((key, value) ->
                reasonSums.merge(key, value, Integer::sum)
            );
        }

        // 3단계: 합계 행 생성
        return HospitalTransferRowRes.builder()
            .rowKey(grade + "-sum")
            .rowLabel(grade + "학년 합계")
            .total(totalSum)
            .counts(reasonSums)
            .build();
    }

    /**
     * 단일 성별 요약 행 생성 (StatisticsGenderSummaryBuilder.RowCreator 구현)
     *
     * <p>genderSummaryBuilder가 호출하는 행 생성 전략 메서드입니다.
     *
     * @param genderKey                         성별 키 (M/F/ALL)
     * @param genderLabel                       성별 라벨
     * @param data                              성별별 데이터
     * @param categories                        카테고리 목록
     * @param countExtractor                    count 추출 함수 (사용하지 않음, 직접 접근)
     * @param categoryCodeExtractor             카테고리 코드 추출 함수 (사용하지 않음, 직접 접근)
     * @param categoryCodeFromCategoryExtractor 카테고리 객체에서 코드 추출 함수 (사용하지 않음, 직접 접근)
     * @return 성별 요약 행
     */
    private HospitalTransferRowRes createGenderSummaryRow(
        String genderKey,
        String genderLabel,
        List<HospitalTransferStatisticsRow> data,
        List<TransferReasonRow> categories,
        java.util.function.Function<HospitalTransferStatisticsRow, Integer> countExtractor,
        java.util.function.Function<HospitalTransferStatisticsRow, String> categoryCodeExtractor,
        java.util.function.Function<TransferReasonRow, String> categoryCodeFromCategoryExtractor) {

        // 1단계: 모든 카테고리를 0으로 초기화
        Map<String, Integer> reasonTotals = new LinkedHashMap<>();
        for (TransferReasonRow category : categories) {
            reasonTotals.put(category.getReasonCode(), 0);
        }

        // 2단계: 데이터 합산
        int total = 0;
        for (HospitalTransferStatisticsRow row : data) {
            String reasonCode = row.getTransferReasonCode();
            int count = row.getTransferCount();
            total += count;

            reasonTotals.put(reasonCode,
                reasonTotals.getOrDefault(reasonCode, 0) + count);
        }

        // 3단계: counts 맵에 reasonCode → count 직접 저장
        Map<String, Integer> counts = new LinkedHashMap<>(reasonTotals);

        return HospitalTransferRowRes.builder()
            .rowKey(genderKey)
            .rowLabel(genderLabel)
            .total(total)
            .counts(counts)
            .build();
    }

    /**
     * 기준별 그룹핑 키 추출
     *
     * @param aggregationBasis 집계 기준
     * @return 그룹핑에 사용할 필드명
     */
    private String getGroupingKey(AggregationBasis aggregationBasis) {
        return switch (aggregationBasis) {
            case GRADE -> "gradeKey";
            case CLASS -> "classKey";
            case MONTH -> "monthKey";
        };
    }

    /**
     * Row에서 그룹핑 키 추출 (NULL은 빈 문자열로)
     * <p>
     * v2.0: GRADE + genderIncluded=true일 때 성별도 포함
     *
     * @param row                     행 데이터
     * @param groupingKey             그룹핑 필드명
     * @param includeGenderInGrouping 성별 포함 여부
     * @return 그룹핑 키 (null이면 빈 문자열)
     */
    private String extractGroupKey(
        HospitalTransferStatisticsRow row,
        String groupingKey,
        boolean includeGenderInGrouping) {

        String key = switch (groupingKey) {
            case "gradeKey" -> row.getGradeKey();
            case "classKey" -> row.getClassKey();
            case "monthKey" -> row.getMonthKey();
            default -> "";
        };

        // GradeClassStatisticsService 패턴 적용: null을 빈 문자열로 변환
        key = key != null ? key : "";

        // v2.0: GRADE + genderIncluded=true일 때 성별 추가 (예: "1-M", "1-F")
        if (includeGenderInGrouping && !key.isEmpty()) {
            String gender = row.getGender() != null ? row.getGender() : "UNKNOWN";
            key = key + "-" + gender;
        }

        return key;
    }

    /**
     * Row에서 라벨 추출 (NULL은 빈 문자열로)
     * <p>
     * v2.0: GRADE + genderIncluded=true일 때 성별도 포함
     *
     * @param row                     행 데이터
     * @param aggregationBasis        집계 기준
     * @param includeGenderInGrouping 성별 포함 여부
     * @return 행 라벨 (null이면 빈 문자열)
     */
    private String extractRowLabel(
        HospitalTransferStatisticsRow row,
        AggregationBasis aggregationBasis,
        boolean includeGenderInGrouping) {

        String label = switch (aggregationBasis) {
            case GRADE -> row.getGradeLabel();
            case CLASS -> row.getClassLabel();
            case MONTH -> row.getMonthLabel();
        };

        // GradeClassStatisticsService 패턴 적용: null을 빈 문자열로 변환
        label = label != null ? label : "";

        // v2.0: GRADE + genderIncluded=true일 때 성별 추가 (예: "1학년 남자", "1학년 여자")
        if (includeGenderInGrouping && !label.isEmpty() && row.getGender() != null) {
            String genderLabel =
                "M".equals(row.getGender()) ? "남자" : "F".equals(row.getGender()) ? "여자" : "미지정";
            label = label + " " + genderLabel;
        }

        return label;
    }

    /**
     * 누락된 월 데이터 채우기 (0으로 초기화)
     * <p>
     * StatisticsService의 패턴을 참고하여 구현 MONTH 기준으로 조회할 때 모든 월을 응답에 포함 (빈 월은 0으로)
     *
     * @param monthlyGrouped 월별로 그룹핑된 데이터 (수정됨)
     * @param allYearMonths  전체 월 범위 (startYearMonth ~ endYearMonth, YYYY-MM 형식)
     * @param actualMonths   실제 데이터가 있는 월 집합 (YYYY-MM 형식)
     * @param categories     이송 사유 카테고리 목록
     */
    private void fillMissingMonths(
        Map<String, List<HospitalTransferStatisticsRow>> monthlyGrouped,
        List<String> allYearMonths,
        Set<String> actualMonths,
        List<TransferReasonRow> categories) {

        for (String yearMonth : allYearMonths) {
            // yearMonth는 YYYY-MM 형식 (e.g., "2024-01")
            if (!actualMonths.contains(yearMonth)) {
                // 누락된 월에 대해 빈 행 생성 (0으로 초기화)
                List<HospitalTransferStatisticsRow> emptyMonthData = new ArrayList<>();

                // monthLabel 생성: "2024-01" → "2024년 1월"
                String year = yearMonth.substring(0, 4);
                String month = yearMonth.substring(5, 7);
                String monthLabel = year + "년 " + Integer.parseInt(month) + "월";

                // 모든 카테고리를 0으로 초기화
                for (TransferReasonRow category : categories) {
                    HospitalTransferStatisticsRow emptyRow = HospitalTransferStatisticsRow.builder()
                        .monthKey(yearMonth)
                        .monthLabel(monthLabel)
                        .transferReasonCode(category.getReasonCode())
                        .transferCount(0)
                        .build();

                    emptyMonthData.add(emptyRow);
                }

                // 누락된 월의 데이터를 grouped에 추가
                monthlyGrouped.put(yearMonth, emptyMonthData);
            }
        }
    }

    /**
     * 기준별로 행 정렬
     * <p>
     * GRADE: 숫자 정렬 (1, 2, 3, ...) - v2.0: genderIncluded=true일 때 (1-M, 1-F, 2-M, 2-F, ...) CLASS:
     * 문자열 정렬 (1-1, 1-2, 2-1, ...) MONTH: 숫자 정렬 (202401, 202402, ... 연도-월 순서)
     *
     * @param rows                    행 목록
     * @param basis                   집계 기준
     * @param includeGenderInGrouping 성별 포함 여부
     */
    private void sortRowsByBasis(
        List<HospitalTransferRowRes> rows,
        AggregationBasis basis,
        boolean includeGenderInGrouping) {

        if (basis == AggregationBasis.MONTH) {
            // MONTH: YYYY-MM 형식 숫자 정렬 (연도-월 순서)
            rows.sort((a, b) -> {
                String keyA = a.getRowKey() != null ? a.getRowKey() : "0000-00";
                String keyB = b.getRowKey() != null ? b.getRowKey() : "0000-00";
                try {
                    // "2024-01" → "202401" 변환하여 숫자 비교
                    long numA = Long.parseLong(keyA.replace("-", ""));
                    long numB = Long.parseLong(keyB.replace("-", ""));
                    return Long.compare(numA, numB);
                } catch (NumberFormatException e) {
                    return keyA.compareTo(keyB);  // Fallback: 문자열 비교
                }
            });
        } else if (basis == AggregationBasis.GRADE && includeGenderInGrouping) {
            // v2.0: GRADE + genderIncluded=true
            // 정렬: 1-M, 1-F, 1-ALL, 2-M, 2-F, 2-ALL, ... (학년 숫자 → 남-여-계)
            rows.sort((a, b) -> {
                String keyA = a.getRowKey() != null ? a.getRowKey() : "";
                String keyB = b.getRowKey() != null ? b.getRowKey() : "";

                // "1-M" → ["1", "M"] 분리
                String[] partsA = keyA.split("-");
                String[] partsB = keyB.split("-");

                try {
                    // 1단계: 학년 숫자로 정렬
                    int gradeA = Integer.parseInt(partsA[0]);
                    int gradeB = Integer.parseInt(partsB[0]);
                    if (gradeA != gradeB) {
                        return Integer.compare(gradeA, gradeB);
                    }

                    // 2단계: 성별로 정렬 (M=0 → F=1 → ALL=2)
                    if (partsA.length > 1 && partsB.length > 1) {
                        String genderA = partsA[1];
                        String genderB = partsB[1];
                        // M (0) → F (1) → ALL (2) 순서
                        int genderOrderA = "M".equals(genderA) ? 0
                            : "F".equals(genderA) ? 1 : "ALL".equals(genderA) ? 2 : 3;
                        int genderOrderB = "M".equals(genderB) ? 0
                            : "F".equals(genderB) ? 1 : "ALL".equals(genderB) ? 2 : 3;
                        return Integer.compare(genderOrderA, genderOrderB);
                    }
                } catch (NumberFormatException e) {
                    return keyA.compareTo(keyB);  // Fallback: 문자열 비교
                }

                return keyA.compareTo(keyB);
            });
        } else {
            // GRADE & CLASS: 문자열 정렬 (자연스러운 순서)
            rows.sort((a, b) -> {
                String keyA = a.getRowKey() != null ? a.getRowKey() : "";
                String keyB = b.getRowKey() != null ? b.getRowKey() : "";
                return keyA.compareTo(keyB);
            });
        }
    }

    // 엑셀 다운로드
    public byte[] downloadExcel(HospitalTransferStatisticsSearchReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        try {
            String fileName = "병원이송_건강상담_집계.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0);

            School school = schoolMapper.selectByOid(request.getSchoolOid())
                .orElseThrow(() -> new CommonException(
                    ExceptionCode.SCHOOL_NOT_FOUND));

            // 제목
            sheet.getRow(0).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(request.getTransferType() == TransferType.HOSPITALIZATION ? "병원이송 통계"
                    : "건강상담 통계");

            // 학교명

            String schoolSub = SchoolUtils.convertSubToString(request.getSchoolSub());
            if (!schoolSub.isEmpty()) {
                schoolSub = "(" + schoolSub + ")";
            }

            sheet.getRow(2).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue("학교명 : " + school.getSchoolName() + schoolSub);

            // 기간
            String period = "기간 : ";

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += DateUtils.yyyyMMddToDash(request.getStartDate()) + " ~ "
                    + DateUtils.yyyyMMddToDash(request.getEndDate());
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            HospitalTransferStatisticsWrapperRes data = findHospitalTransferStatistics(
                ao, request);

            List<String> codes = Constant.SC_CODE_ORDER;

            int row = 5;
            for (int i = 1; i <= data.getRows().size(); i++) {

                HospitalTransferRowRes rowData = data.getRows().get(i - 1);

                Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

                // 학년
                sheetRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getRowLabel());

                // 계통별 집계
                for (int j = 0; j < codes.size(); j++) {
                    sheetRow.getCell(j + 1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(rowData.getCounts().get(codes.get(j)));
                }

                // 계
                sheetRow.getCell(ExcelUtils.getColumnIndex("R"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getTotal());

                row++;
            }

            // 합계
            List<HospitalTransferRowRes> summary = data.getRowSummary();

            for (HospitalTransferRowRes summaryRow : summary) {

                Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

                // 성별
                sheetRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(summaryRow.getRowKey().equals("M") ? "남자 합계"
                        : summaryRow.getRowKey().equals("F") ? "여자 합계"
                            : summaryRow.getRowKey().equals("ALL") ? "총 계" : "");

                // 계통
                for (int j = 0; j < codes.size(); j++) {
                    sheet.getRow(row).getCell(j + 1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(summaryRow.getCounts().get(codes.get(j)));
                }

                // 계
                sheetRow.getCell(ExcelUtils.getColumnIndex("R"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(summaryRow.getTotal());

                row++;
            }

            try (ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
                workbook.write(bos);
                workbook.close();
                return bos.toByteArray();
            }
        } catch (IOException e) {
            e.printStackTrace();
            throw new RuntimeException();
        }
    }
}
