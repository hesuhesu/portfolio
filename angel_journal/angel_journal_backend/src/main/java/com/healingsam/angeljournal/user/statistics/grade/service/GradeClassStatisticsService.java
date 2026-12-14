package com.healingsam.angeljournal.user.statistics.grade.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.NumberUtils;
import com.healingsam.angeljournal.common.utils.SchoolUtils;
import com.healingsam.angeljournal.common.utils.StringProcessingUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.statistics.all.dto.req.StatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlyCategoryChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlySymptomChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.SymptomDetailRankRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.SymptomDetailRankWrapper;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomStatisticsRow;
import com.healingsam.angeljournal.user.statistics.all.mapper.StatisticsMapper;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import com.healingsam.angeljournal.user.statistics.grade.dto.req.GradeClassStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.grade.dto.res.GradeClassRowRes;
import com.healingsam.angeljournal.user.statistics.grade.dto.res.GradeClassStatisticsWrapperRes;
import com.healingsam.angeljournal.user.statistics.grade.dto.row.GradeClassStatisticsRow;
import com.healingsam.angeljournal.user.statistics.grade.mapper.GradeClassStatisticsMapper;
import com.healingsam.angeljournal.user.statistics.utils.StatisticsChartBuilder;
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
import org.springframework.cache.annotation.Cacheable;
import org.springframework.core.io.Resource;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

import static java.util.stream.Collectors.groupingBy;
import static java.util.stream.Collectors.toList;

/**
 * 학년/반/월별 통계 서비스
 * <p>
 * 기준(aggregationBasis)에 따라 다른 응답 구조를 생성합니다: - GRADE: 학년별 집계 (rowKey = "1", "2", "3") - CLASS: 반별 집계
 * (rowKey = "1-1", "1-2", ...) - MONTH: 월별 집계 (rowKey = "2024-03", "2024-04", ...)
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class GradeClassStatisticsService {

    private final GradeClassStatisticsMapper gradeClassStatisticsMapper;
    private final AuthUtils authUtils;
    private final MemberSchoolMapper memberSchoolMapper;
    private final StatisticsDataNormalizationUtils normalizationUtils;
    private final StatisticsChartBuilder chartBuilder;
    private final StatisticsAuthorizationUtils statisticsAuthorizationUtils;
    private final StatisticsGenderSummaryBuilder genderSummaryBuilder;
    private final FileUtils fileUtils;
    private final SchoolMapper schoolMapper;
    private final StatisticsMapper statisticsMapper;
    private final StatisticsChartBuilder statisticsChartBuilder;

    /**
     * 학년/반/월별 통계 조회 (캐싱 적용: 10분)
     *
     * @param ao      인증 객체
     * @param request 검색 조건
     * @return 기준별 집계된 통계 응답
     */
    @Cacheable(value = "gradeClassStatistics",
        key = "#request.schoolOid + '_' + #request.aggregationBasis + '_' + #request.startDate + '_' + #request.endDate + '_' + (#request.genderIncluded != null ? #request.genderIncluded : 'ALL')",
        unless = "#result == null")
    public GradeClassStatisticsWrapperRes findGradeClassStatistics(
        AuthenticationObject ao,
        GradeClassStatisticsSearchReq request) {

        long startTime = System.currentTimeMillis();

        // 1. 권한 체크 및 학교 필터링
//        Integer allowedSchoolOid = statisticsAuthorizationUtils.validateAndGetSchoolOid(
//            request.getSchoolOid(),
//            ao,
//            authUtils,
//            memberSchoolMapper
//        );
        request.setSchoolOid(request.getSchoolOid());

        // 2. 증상 카테고리 로드
        List<SymptomCategoryRow> categories =
            gradeClassStatisticsMapper.selectSymptomCategories();

        // 3. 원천 데이터 일괄 조회 (모든 성별, 학생+교직원)
        List<GradeClassStatisticsRow> rawData =
            gradeClassStatisticsMapper.selectStatistic(request);

        rawData.forEach(e -> e.setSymptomName(Constant.SC_USED.get(e.getCategoryCode())));

        // 월별의 경우 교직원 포함 여부 필터링
//        if (request.getAggregationBasis() == AggregationBasis.MONTH) {
//            if (request.getWorkerInclude() == null) {
//                throw new CommonException("교직원 포함 여부를 선택해주세요.", HttpStatus.BAD_REQUEST);
//            }
//
//            if (request.getWorkerInclude() == WorkerInclude.EXCLUDE) {
//                rawData = rawData.stream().filter(e -> !e.getFlag().equals("W")).toList();
//            }
//        } else {
//            // 기본은 교직원 미포함
//            rawData = rawData.stream().filter(e -> !e.getFlag().equals("W")).toList();
//        }

        long queryTime = System.currentTimeMillis();
        log.debug("[GradeClassStatistics] SQL 조회 완료: {}ms, {} rows", queryTime - startTime,
            rawData.size());

        // 4. 기준별 테이블 행 생성
        List<GradeClassRowRes> rows = buildTableRows(rawData, request, categories);

        // 5. 차트 데이터 생성
        // ✅ chartBuilder 직접 사용 (GradeClassStatisticsRow → SymptomStatisticsRow 변환)
        List<SymptomStatisticsRow> symptomStats = convertToSymptomStatisticsRows(rawData,
            categories);
        StatisticsSearchReq statsRequest = StatisticsSearchReq.builder()
            .startYearMonth(request.getStartDate().substring(0, 6))
            .endYearMonth(request.getEndDate().substring(0, 6))
            .build();

        Map<String, Integer> categoryChart = chartBuilder.buildCategoryChart(symptomStats);
        Map<String, Map<String, Integer>> symptomCharts = chartBuilder.buildSymptomCharts(
            symptomStats);
        List<MonthlyCategoryChartRes> monthlyCategoryCharts = chartBuilder.buildMonthlyCategoryCharts(
            symptomStats, statsRequest);
        Map<String, List<MonthlySymptomChartRes>> monthlySymptomCharts = chartBuilder.buildMonthlySymptomCharts(
            symptomStats, statsRequest);

        // 6. 기준별로 다른 로직으로 요약 행 생성 (rowSummary)
        List<GradeClassRowRes> rowSummary = buildRowSummary(rawData, request, categories);

        long endTime = System.currentTimeMillis();
        log.debug("[GradeClassStatistics] 전체 처리: {}ms", endTime - startTime);

        // 상세 증상 탑5 세팅
        List<SymptomDetailRankWrapper> symptomDetailRank = getSymptomDetailRank(request,
            symptomCharts);

        return GradeClassStatisticsWrapperRes.builder()
            .categories(categories)
            .rows(rows)
            .categoryChart(categoryChart)
            .symptomCharts(symptomCharts)
            .monthlyCategoryCharts(monthlyCategoryCharts)
            .monthlySymptomCharts(monthlySymptomCharts)
            .rowSummary(rowSummary)
            .symptomDetailRank(symptomDetailRank)
            .build();
    }

    private List<SymptomDetailRankWrapper> getSymptomDetailRank(
        GradeClassStatisticsSearchReq request,
        Map<String, Map<String, Integer>> symptomCharts) {

        List<SymptomDetailRankWrapper> response = new ArrayList<>();

        String startDate = DateUtils.yyyyMMddToDash(request.getStartDate());
        String endDate = DateUtils.yyyyMMddToDash(request.getEndDate());
        int schoolOid = request.getSchoolOid();
        String schoolSub = request.getSchoolSub();

        Set<String> codes = symptomCharts.keySet();

        for (String key : codes) {
            List<SymptomDetailRankRes> ranks = statisticsMapper.selectSymptomDetailRank(
                startDate, endDate, schoolOid, schoolSub, List.of(key));
            response.add(
                SymptomDetailRankWrapper.builder().symptomCategoryCode(key)
                    .symptomCategoryName(Constant.SC_USED.get(key)).list(ranks)
                    .build());
        }

        // 상위 5개 외
        Set<String> top5Codes = statisticsChartBuilder.top5ByInnerValue(symptomCharts).keySet();
        Set<String> otherCodes = new HashSet<>();
        for (String cd : Constant.SC_USED.keySet()) {
            if (!top5Codes.contains(cd)) {
                otherCodes.add(cd);
            }
        }

        List<SymptomDetailRankRes> ranks = statisticsMapper.selectSymptomDetailRank(
            startDate, endDate, schoolOid, schoolSub,
            otherCodes.stream().toList());
        response.add(
            SymptomDetailRankWrapper.builder().symptomCategoryCode("그 외")
                .symptomCategoryName("그 외").list(ranks)
                .build());

        return response;
    }

    /**
     * 기준별 테이블 행 생성 categoryCode별 카테고리 합계를 생성합니다.
     * <p>
     * v2.1: GRADE + genderIncluded=true일 때 성별로도 분리
     */
    private List<GradeClassRowRes> buildTableRows(
        List<GradeClassStatisticsRow> rawData,
        GradeClassStatisticsSearchReq request,
        List<SymptomCategoryRow> categories) {

        // 기준별로 그룹핑하는 키 생성
        String groupingKey = getGroupingKey(request.getAggregationBasis());

        // v2.1: GRADE + genderIncluded=true일 때 성별도 그룹핑에 포함
        boolean includeGenderInGrouping =
            Boolean.TRUE.equals(request.getGenderIncluded());

        // 기준별 키로 데이터 그룹핑 (성별 포함 여부에 따라)
        Map<String, List<GradeClassStatisticsRow>> grouped = rawData.stream()
            .collect(Collectors.groupingBy(
                row -> extractGroupKey(row, groupingKey, includeGenderInGrouping),
                LinkedHashMap::new,
                toList()));

        List<GradeClassRowRes> rows = new ArrayList<>();

        for (Map.Entry<String, List<GradeClassStatisticsRow>> entry : grouped.entrySet()) {
            String key = entry.getKey();
            List<GradeClassStatisticsRow> data = entry.getValue();

            GradeClassStatisticsRow firstRow = data.get(0);
            String rowLabel = extractRowLabel(firstRow, request.getAggregationBasis(),
                includeGenderInGrouping);

            // categoryCode별 카운트 맵 생성 (카테고리 합계)
            Map<String, Integer> categoryTotals = new LinkedHashMap<>();
            int total = 0;

            for (GradeClassStatisticsRow row : data) {
                String categoryName = row.getCategoryName() != null ? row.getCategoryName() : "";
                int count = row.getVisitCount();
                total += count;

                // categoryName을 categoryCode로 변환하여 합산
                String categoryCode = categories.stream()
                    .filter(c -> c.getCategoryName().equals(categoryName))
                    .map(SymptomCategoryRow::getCategoryCode)
                    .findFirst()
                    .orElse("");

                categoryTotals.put(categoryCode,
                    categoryTotals.getOrDefault(categoryCode, 0) + count);
            }

            // counts 맵에 categoryCode → count 직접 저장
            Map<String, Integer> counts = new LinkedHashMap<>(categoryTotals);

            rows.add(GradeClassRowRes.builder()
                .rowKey(key)
                .rowLabel(rowLabel)
                .total(total)
                .counts(counts)
                .build());
        }

        // v2.1: GRADE + genderIncluded=true일 때 누락된 성별 행 채우기
        if (includeGenderInGrouping) {
            rows = ensureRowGenderCompletion(rows, categories, request.getAggregationBasis());
        }

        // 기준별로 정렬
        sortRowsByBasis(rows, request.getAggregationBasis(), includeGenderInGrouping);

        // ✅ CLASS 기준일 때만 학년 합계 행 삽입
        if (request.getAggregationBasis() == AggregationBasis.CLASS
            && !request.getGenderIncluded()) {
            rows = insertGradeSubtotalRows(rows, categories);
        }

        // ✅ 모든 카테고리 조합을 0으로 정규화 (Missing data 채우기)
        return normalizationUtils.normalizeTableRows(rows, categories);
    }

    /**
     * 기준별 그룹핑 키 생성
     */
    private String getGroupingKey(AggregationBasis basis) {
        return basis.name();
    }

    /**
     * 행 데이터에서 그룹핑 키 추출 (NULL은 빈 문자열로)
     * <p>
     * v2.1: GRADE + genderIncluded=true일 때 성별도 포함
     */
    private String extractGroupKey(
        GradeClassStatisticsRow row,
        String groupingKey,
        boolean includeGenderInGrouping) {

        String key = switch (groupingKey) {
            case "GRADE" -> row.getGradeKey();
            case "CLASS" -> row.getClassKey();
            case "MONTH" -> row.getMonthKey();
            default -> throw new IllegalArgumentException("Unknown grouping key: " + groupingKey);
        };

        key = key != null ? key : "";

        // v2.1: GRADE + genderIncluded=true일 때 성별 포함 (예: "1-M", "1-F")
        if (includeGenderInGrouping && !key.isEmpty()) {
            String gender = row.getGender() != null ? row.getGender() : "UNKNOWN";
            key = key + "-" + gender;
        }

        return key;
    }

    /**
     * 행 라벨 추출 (NULL은 빈 문자열로)
     * <p>
     * v2.1: GRADE + genderIncluded=true일 때 성별도 포함
     */
    private String extractRowLabel(
        GradeClassStatisticsRow row,
        AggregationBasis basis,
        boolean includeGenderInGrouping) {

        String label = switch (basis) {
            case GRADE -> row.getGradeLabel();
            case CLASS -> row.getClassLabel();
            case MONTH -> row.getMonthLabel();
            default -> throw new IllegalArgumentException("Unknown basis: " + basis);
        };

        label = label != null ? label : "";

        // v2.1: GRADE + genderIncluded=true일 때 성별 추가 (예: "1학년 남자", "1학년 여자")
        if (includeGenderInGrouping && !label.isEmpty() && row.getGender() != null) {
            String genderLabel =
                "M".equals(row.getGender()) ? "남자" : "F".equals(row.getGender()) ? "여자" : "미지정";
            label = label + " " + genderLabel;
        }

        return label;
    }

    /**
     * 기준별 정렬 (텍스트 순서)
     * <p>
     * v2.1: GRADE + genderIncluded=true일 때 학년 숫자 → 성별(M/F) 순서로 정렬
     */
    private void sortRowsByBasis(
        List<GradeClassRowRes> rows,
        AggregationBasis basis,
        boolean includeGenderInGrouping) {

        rows.sort((a, b) -> {
            String keyA = a.getRowKey() != null ? a.getRowKey() : "";
            String keyB = b.getRowKey() != null ? b.getRowKey() : "";

            // "1-M" → ["1", "M"] 분리
            String[] partsA = keyA.split("-");
            String[] partsB = keyB.split("-");

            try {
                // 1단계: 학년 숫자로 정렬
                try {
                    int gradeA = Integer.parseInt(partsA[0]);
                    int gradeB = Integer.parseInt(partsB[0]);
                    if (gradeA != gradeB) {
                        return Integer.compare(gradeA, gradeB);
                    }
                } catch (NumberFormatException e) {
                    return partsA[0].compareTo(partsB[0]);
                }

                if (includeGenderInGrouping) {
                    if (partsA.length > 2 && partsB.length > 2) {
                        try {
                            int classA = Integer.parseInt(partsA[1]);
                            int classB = Integer.parseInt(partsB[1]);
                            if (classA != classB) {
                                return Integer.compare(classA, classB);
                            }
                        } catch (NumberFormatException e) {
                            return partsA[1].compareTo(partsB[1]);
                        }
                    }
                } else {
                    if (partsA.length > 1 && partsB.length > 1) {
                        try {
                            int classA = Integer.parseInt(partsA[1]);
                            int classB = Integer.parseInt(partsB[1]);
                            if (classA != classB) {
                                return Integer.compare(classA, classB);
                            }
                        } catch (NumberFormatException e) {
                            return partsA[1].compareTo(partsB[1]);
                        }
                    }
                }

                // 2단계: 성별로 정렬 (M=0 → F=1)
                if (includeGenderInGrouping) {
                    if (partsA.length > 1 && partsB.length > 1) {
                        String genderA = partsA[partsA.length - 1];
                        String genderB = partsB[partsB.length - 1];
                        // M (0) → F (1) 순서
                        int genderOrderA = "M".equals(genderA) ? 0 : "F".equals(genderA) ? 1 : 2;
                        int genderOrderB = "M".equals(genderB) ? 0 : "F".equals(genderB) ? 1 : 2;
                        return Integer.compare(genderOrderA, genderOrderB);
                    }
                }
            } catch (NumberFormatException e) {
                return keyA.compareTo(keyB);  // Fallback: 문자열 비교
            }

            return keyA.compareTo(keyB);
        });
    }

    /**
     * 학년 합계 행 삽입
     *
     * <p>CLASS 기준일 때 학년이 바뀌는 순간 이전 학년의 모든 반 데이터를 합산하여 합계 행을 삽입합니다.
     * 예: 1-1, 1-2, [1-sum], 2-1, 2-2, [2-sum]
     *
     * @param rows       정렬된 rows 리스트 (학년-반 순서)
     * @param categories 증상 카테고리 목록
     * @return 학년 합계 행이 삽입된 rows 리스트
     */
    private List<GradeClassRowRes> insertGradeSubtotalRows(
        List<GradeClassRowRes> rows,
        List<SymptomCategoryRow> categories) {

        if (rows.isEmpty()) {
            return rows;
        }

        List<GradeClassRowRes> result = new ArrayList<>();
        List<GradeClassRowRes> currentGradeRows = new ArrayList<>();
        String currentGrade = null;

        for (GradeClassRowRes row : rows) {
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
     * 기준별로 다른 로직을 사용하여 요약 행 생성
     * <p>
     * GRADE: - genderIncluded=true → M/F/ALL 3줄 생성 + 누락된 성별 0으로 채우기 - genderIncluded=false → ALL
     * 1줄만 생성 CLASS/MONTH: - ALL 1줄만 생성
     *
     * @param rawData    원천 데이터
     * @param request    조회 요청
     * @param categories 카테고리 목록
     * @return 기준별로 다른 요약 행 목록
     */
    private List<GradeClassRowRes> buildRowSummary(
        List<GradeClassStatisticsRow> rawData,
        GradeClassStatisticsSearchReq request,
        List<SymptomCategoryRow> categories) {

        return switch (request.getAggregationBasis()) {
            case GRADE, CLASS, MONTH -> {
                if (Boolean.TRUE.equals(request.getGenderIncluded())) {
                    // M/F/ALL 3줄 생성 + 누락된 성별 0으로 채우기
                    List<GradeClassRowRes> summaryRows =
                        genderSummaryBuilder.buildGenderSummaryRows(
                            rawData,
                            categories,
                            true,  // genderIncluded=true
                            GradeClassStatisticsRow::getVisitCount,
                            row -> {
                                String categoryName =
                                    row.getCategoryName() != null ? row.getCategoryName() : "";
                                return categories.stream()
                                    .filter(c -> c.getCategoryName().equals(categoryName))
                                    .map(SymptomCategoryRow::getCategoryCode)
                                    .findFirst()
                                    .orElse("");
                            },
                            GradeClassStatisticsRow::getGender,
                            SymptomCategoryRow::getCategoryCode,
                            this::createGenderSummaryRow
                        );
                    // ✅ v2.1: 누락된 성별 행 채우기 (M, F, ALL 모두 포함)
                    yield ensureGenderCompletion(summaryRows, categories);
                } else {
                    // genderIncluded=false일 때는 ALL 행만
                    yield buildAllOnlySummary(rawData, categories);
                }
            }
        };
    }

    /**
     * ALL 행만 생성 (단순 총합)
     * <p>
     * CLASS/MONTH 기준 또는 GRADE + genderIncluded=false일 때 사용
     *
     * @param rawData    원천 데이터
     * @param categories 카테고리 목록
     * @return ALL 행 (1개만 포함)
     */
    private List<GradeClassRowRes> buildAllOnlySummary(
        List<GradeClassStatisticsRow> rawData,
        List<SymptomCategoryRow> categories) {

        // 1단계: 모든 카테고리를 0으로 초기화
        Map<String, Integer> categoryTotals = new LinkedHashMap<>();
        for (SymptomCategoryRow category : categories) {
            categoryTotals.put(category.getCategoryCode(), 0);
        }

        // 2단계: 데이터 합산
        int total = 0;
        for (GradeClassStatisticsRow row : rawData) {
            String categoryName = row.getCategoryName() != null ? row.getCategoryName() : "";
            int count = row.getVisitCount();
            total += count;

            String categoryCode = categories.stream()
                .filter(c -> c.getCategoryName().equals(categoryName))
                .map(SymptomCategoryRow::getCategoryCode)
                .findFirst()
                .orElse("");

            categoryTotals.put(categoryCode,
                categoryTotals.getOrDefault(categoryCode, 0) + count);
        }

        return List.of(GradeClassRowRes.builder()
            .rowKey("ALL")
            .rowLabel("전체")
            .total(total)
            .counts(new LinkedHashMap<>(categoryTotals))
            .build());
    }

    /**
     * v2.1: 성별 완전성 보장 (M, F, ALL 모두 포함)
     * <p>
     * GRADE + genderIncluded=true일 때, 데이터베이스에 특정 성별 데이터가 없으면 해당 성별 행을 생성하지 않는 문제를 해결합니다. M, F, ALL
     * 행이 항상 존재하도록 보장합니다.
     *
     * @param summaryRows 성별 요약 행 (불완전할 수 있음)
     * @param categories  카테고리 목록
     * @return M, F, ALL이 모두 포함된 완전한 요약 행 목록
     */
    private List<GradeClassRowRes> ensureGenderCompletion(
        List<GradeClassRowRes> summaryRows,
        List<SymptomCategoryRow> categories) {

        // 1. 누락된 성별 행을 위한 0 카운트 템플릿 생성
        Map<String, Integer> zeroCountsTemplate = new LinkedHashMap<>();
        for (SymptomCategoryRow category : categories) {
            zeroCountsTemplate.put(category.getCategoryCode(), 0);
        }

        // 2. 현재 존재하는 성별 추적
        Set<String> presentGenders = summaryRows.stream()
            .map(GradeClassRowRes::getRowKey)
            .collect(Collectors.toSet());

        // 3. 결과 리스트 준비
        List<GradeClassRowRes> completeRows = new ArrayList<>(summaryRows);

        // 4. M (남자)이 없으면 추가
        if (!presentGenders.contains("M")) {
            completeRows.add(GradeClassRowRes.builder()
                .rowKey("M")
                .rowLabel("남자")
                .total(0)
                .counts(new LinkedHashMap<>(zeroCountsTemplate))
                .build());
        }

        // 5. F (여자)이 없으면 추가
        if (!presentGenders.contains("F")) {
            completeRows.add(GradeClassRowRes.builder()
                .rowKey("F")
                .rowLabel("여자")
                .total(0)
                .counts(new LinkedHashMap<>(zeroCountsTemplate))
                .build());
        }

        // 6. ALL (전체)이 없으면 추가 (일반적으로는 항상 있음)
        if (!presentGenders.contains("ALL")) {
            completeRows.add(GradeClassRowRes.builder()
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
     * v2.1: rows에서 누락된 성별 행 채우기 (GRADE + genderIncluded=true만 적용)
     * <p>
     * 각 학년마다 M, F이 모두 포함되도록 보장합니다. 예: 1-M, 1-F, 2-M, 2-F, ...
     *
     * @param rows             현재 rows (불완전할 수 있음)
     * @param categories       카테고리 목록
     * @param aggregationBasis
     * @return 모든 학년-성별 조합을 포함한 완전한 rows
     */
    private List<GradeClassRowRes> ensureRowGenderCompletion(
        List<GradeClassRowRes> rows,
        List<SymptomCategoryRow> categories, AggregationBasis aggregationBasis) {

        // 1. 누락된 성별 행을 위한 0 카운트 템플릿 생성
        Map<String, Integer> zeroCountsTemplate = new LinkedHashMap<>();
        for (SymptomCategoryRow category : categories) {
            zeroCountsTemplate.put(category.getCategoryCode(), 0);
        }

        // 2. 현재 행들을 학년별로 그룹화하고 성별 추적
        Map<String, Map<String, GradeClassRowRes>> gradeGenderMap = new LinkedHashMap<>();

        for (GradeClassRowRes row : rows) {
            String rowKey = row.getRowKey();
            if (rowKey == null || !rowKey.contains("-")) {
                continue;
            }

            // "1-M" → ["1", "M"] 분리
            String[] parts = rowKey.split("-");
            if (parts.length < 2) {
                continue;
            }

            String grade = StringProcessingUtils.getBeforeLastKeyword(rowKey, "-");
            String gender = parts[parts.length - 1];

            gradeGenderMap.putIfAbsent(grade, new LinkedHashMap<>());
            gradeGenderMap.get(grade).put(gender, row);
        }

        // 3. 결과 리스트 준비
        List<GradeClassRowRes> completeRows = new ArrayList<>();

        // 4. 각 학년별로 M, F, ALL을 순서대로 추가
        for (Map.Entry<String, Map<String, GradeClassRowRes>> gradeEntry : gradeGenderMap.entrySet()) {
            String grade = gradeEntry.getKey();
            Map<String, GradeClassRowRes> genderRows = gradeEntry.getValue();

            String rowLabel = "";
            if (aggregationBasis == AggregationBasis.GRADE) {
                rowLabel = grade + "학년";
            } else if (aggregationBasis == AggregationBasis.CLASS) {
                String[] split = grade.split("-");
                if (split.length > 1) {
                    rowLabel = split[0] + "학년 " + split[1] + "반";
                }
            } else {
                String[] split = grade.split("-");
                if (split.length > 1) {
                    try {
                        rowLabel = split[0] + "년 " + Integer.parseInt(split[1]) + "월";
                    } catch (NumberFormatException e) {
                        rowLabel = split[0] + "년 " + split[1] + "월";
                    }
                }
            }

            // M (남자)
            GradeClassRowRes mRow;
            if (genderRows.containsKey("M")) {
                mRow = genderRows.get("M");
                completeRows.add(mRow);
            } else {
                mRow = GradeClassRowRes.builder()
                    .rowKey(grade + "-M")
                    .rowLabel(rowLabel + " 남자")
                    .total(0)
                    .counts(new LinkedHashMap<>(zeroCountsTemplate))
                    .build();
                completeRows.add(mRow);
            }

            // F (여자)
            GradeClassRowRes fRow;
            if (genderRows.containsKey("F")) {
                fRow = genderRows.get("F");
                completeRows.add(fRow);
            } else {
                fRow = GradeClassRowRes.builder()
                    .rowKey(grade + "-F")
                    .rowLabel(rowLabel + " 여자")
                    .total(0)
                    .counts(new LinkedHashMap<>(zeroCountsTemplate))
                    .build();
                completeRows.add(fRow);
            }

            // ALL (전체) - M과 F의 합계
            Map<String, Integer> allCounts = new LinkedHashMap<>(zeroCountsTemplate);
            int allTotal = 0;

            // M 행의 counts를 합산
            if (mRow.getCounts() != null) {
                for (Map.Entry<String, Integer> entry : mRow.getCounts().entrySet()) {
                    allCounts.put(entry.getKey(),
                        allCounts.getOrDefault(entry.getKey(), 0) + entry.getValue());
                }
                allTotal += mRow.getTotal() != null ? mRow.getTotal() : 0;
            }

            // F 행의 counts를 합산
            if (fRow.getCounts() != null) {
                for (Map.Entry<String, Integer> entry : fRow.getCounts().entrySet()) {
                    allCounts.put(entry.getKey(),
                        allCounts.getOrDefault(entry.getKey(), 0) + entry.getValue());
                }
                allTotal += fRow.getTotal() != null ? fRow.getTotal() : 0;
            }

            completeRows.add(GradeClassRowRes.builder()
                .rowKey(grade + "-sum")
                .rowLabel(rowLabel + " 합계")
                .total(allTotal)
                .counts(allCounts)
                .build());
        }

        return completeRows;
    }

    /**
     * 단일 학년 합계 행 생성
     *
     * @param grade      학년 ("1", "2", etc)
     * @param gradeRows  해당 학년의 모든 반 데이터
     * @param categories 증상 카테고리 목록
     * @return 학년 합계 행
     */
    private GradeClassRowRes createGradeSubtotalRow(
        String grade,
        List<GradeClassRowRes> gradeRows,
        List<SymptomCategoryRow> categories) {

        // 1단계: 모든 카테고리를 0으로 초기화
        Map<String, Integer> countsSums = new LinkedHashMap<>();
        for (SymptomCategoryRow category : categories) {
            countsSums.put(category.getCategoryCode(), 0);
        }

        // 2단계: 해당 학년의 모든 반 데이터 합산
        int totalSum = 0;
        for (GradeClassRowRes row : gradeRows) {
            totalSum += row.getTotal();
            row.getCounts().forEach((key, value) ->
                countsSums.merge(key, value, Integer::sum)
            );
        }

        // 3단계: 합계 행 생성
        return GradeClassRowRes.builder()
            .rowKey(grade + "-sum")
            .rowLabel(grade + "학년 합계")
            .total(totalSum)
            .counts(countsSums)
            .build();
    }

    /**
     * 성별 요약 행 생성 (단일) - StatisticsGenderSummaryBuilder.RowCreator 구현
     *
     * <p>genderSummaryBuilder가 호출하는 행 생성 전략 메서드입니다.
     * 주어진 데이터를 categoryCode별로 합산하여 한 행 생성 모든 카테고리를 0으로 초기화 후 합산 (missing data 채우기)
     *
     * @param genderKey                         M/F/ALL (rowKey로 사용)
     * @param genderLabel                       남자/여자/전체 (rowLabel로 사용)
     * @param data                              해당 성별의 데이터
     * @param categories                        증상 카테고리 목록
     * @param countExtractor                    count 추출 함수 (사용하지 않음, 직접 접근)
     * @param categoryCodeExtractor             카테고리 코드 추출 함수 (사용하지 않음, 직접 접근)
     * @param categoryCodeFromCategoryExtractor 카테고리 객체에서 코드 추출 함수 (사용하지 않음, 직접 접근)
     * @return 성별 요약 행
     */
    private GradeClassRowRes createGenderSummaryRow(
        String genderKey,
        String genderLabel,
        List<GradeClassStatisticsRow> data,
        List<SymptomCategoryRow> categories,
        java.util.function.Function<GradeClassStatisticsRow, Integer> countExtractor,
        java.util.function.Function<GradeClassStatisticsRow, String> categoryCodeExtractor,
        java.util.function.Function<SymptomCategoryRow, String> categoryCodeFromCategoryExtractor) {

        // 1단계: 모든 카테고리를 0으로 초기화 (missing data 채우기)
        Map<String, Integer> categoryTotals = new LinkedHashMap<>();
        for (SymptomCategoryRow category : categories) {
            categoryTotals.put(category.getCategoryCode(), 0);
        }

        // 2단계: 데이터 합산
        int total = 0;
        for (GradeClassStatisticsRow row : data) {
            String categoryName = row.getCategoryName() != null ? row.getCategoryName() : "";
            int count = row.getVisitCount();
            total += count;

            // categoryName을 categoryCode로 변환하여 합산
            String categoryCode = categories.stream()
                .filter(c -> c.getCategoryName().equals(categoryName))
                .map(SymptomCategoryRow::getCategoryCode)
                .findFirst()
                .orElse("");

            categoryTotals.put(categoryCode,
                categoryTotals.getOrDefault(categoryCode, 0) + count);
        }

        // 3단계: counts 맵에 categoryCode → count 직접 저장
        Map<String, Integer> counts = new LinkedHashMap<>(categoryTotals);

        return GradeClassRowRes.builder()
            .rowKey(genderKey)
            .rowLabel(genderLabel)
            .total(total)
            .counts(counts)
            .build();
    }

    /**
     * GradeClassStatisticsRow → SymptomStatisticsRow 변환 chartBuilder에서 사용하기 위한 데이터 형식 변환
     */
    private List<SymptomStatisticsRow> convertToSymptomStatisticsRows(
        List<GradeClassStatisticsRow> gradeData,
        List<SymptomCategoryRow> categories) {

        // categoryName → categoryCode 매핑 캐시
        Map<String, String> categoryNameToCodeMap = categories.stream()
            .collect(Collectors.toMap(
                SymptomCategoryRow::getCategoryName,
                SymptomCategoryRow::getCategoryCode
            ));

        return gradeData.stream()
            .map(row -> {
                String categoryCode = categoryNameToCodeMap.getOrDefault(row.getCategoryName(), "");

                return SymptomStatisticsRow.builder()
                    .year(row.getYear())
                    .month(row.getMonth())
                    .categoryCode(categoryCode)
                    .symptomName(row.getSymptomName() != null ? row.getSymptomName() : "")
                    .patientCount(row.getVisitCount())
                    .build();
            })
            .collect(Collectors.toList());
    }

    public byte[] downloadExcel(GradeClassStatisticsSearchReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        try {
            String fileName = "학년_반_월별_집계.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            removeAnotherSheet(workbook, request.getAggregationBasis());

            Sheet sheet = workbook.getSheetAt(0);

            School school = schoolMapper.selectByOid(request.getSchoolOid())
                .orElseThrow(() -> new CommonException(
                    ExceptionCode.SCHOOL_NOT_FOUND));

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

            GradeClassStatisticsWrapperRes data = findGradeClassStatistics(ao,
                request);

            List<String> codes = Constant.SC_CODE_ORDER;

            int row = 5;
            for (int i = 1; i <= data.getRows().size(); i++) {

                GradeClassRowRes rowData = data.getRows().get(i - 1);

                Row sheetRow = sheet.getRow(row);
                if (sheetRow == null) {
                    sheetRow = sheet.createRow(row);
                }

                // 학년
                sheet.getRow(row).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getRowLabel());

                // 계통별 집계
                for (int j = 0; j < codes.size(); j++) {
                    sheet.getRow(row).getCell(j + 1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(rowData.getCounts().get(codes.get(j)));
                }

                // 계
                sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("R"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getTotal());

                row++;
            }

            // 합계
            List<GradeClassRowRes> summary = data.getRowSummary();

            for (GradeClassRowRes summaryRow : summary) {

                Row sheetRow = sheet.getRow(row);
                if (sheetRow == null) {
                    sheetRow = sheet.createRow(row);
                }

                // 총계
                sheet.getRow(row).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(summaryRow.getRowLabel());

                // 계통별 집계
                for (int j = 0; j < codes.size(); j++) {
                    sheet.getRow(row).getCell(j + 1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(summaryRow.getCounts().get(codes.get(j)));
                }

                // 계
                sheet.getRow(row).getCell(ExcelUtils.getColumnIndex("R"),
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

    // 사용할 시트만 남기고 모두 삭제
    private void removeAnotherSheet(Workbook workbook, AggregationBasis aggregationBasis) {
        switch (aggregationBasis) {
            case AggregationBasis.GRADE:
                workbook.removeSheetAt(1);
                workbook.removeSheetAt(1);
                break;
            case AggregationBasis.CLASS:
                workbook.removeSheetAt(0);
                workbook.removeSheetAt(1);
                break;
            default:
                workbook.removeSheetAt(0);
                workbook.removeSheetAt(0);
        }
    }
}
