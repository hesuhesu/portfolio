package com.healingsam.angeljournal.user.statistics.all.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.SchoolUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.StatSave;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.statistics.all.dto.req.ManualStatDeleteReq;
import com.healingsam.angeljournal.user.statistics.all.dto.req.ManualStatUpdateReq;
import com.healingsam.angeljournal.user.statistics.all.dto.req.StatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlyCategoryChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.MonthlySymptomChartRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.StatisticRowRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.StatisticRowRes.CategorizedCount;
import com.healingsam.angeljournal.user.statistics.all.dto.res.StatisticsSearchWrapperRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.SymptomDetailRankRes;
import com.healingsam.angeljournal.user.statistics.all.dto.res.SymptomDetailRankWrapper;
import com.healingsam.angeljournal.user.statistics.all.dto.row.StatSaveAggregateRow;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomStatisticsRow;
import com.healingsam.angeljournal.user.statistics.all.mapper.StatSaveMapper;
import com.healingsam.angeljournal.user.statistics.all.mapper.StatisticsMapper;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import com.healingsam.angeljournal.user.statistics.grade.dto.req.GradeClassStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.grade.dto.res.GradeClassRowRes;
import com.healingsam.angeljournal.user.statistics.grade.dto.res.GradeClassStatisticsWrapperRes;
import com.healingsam.angeljournal.user.statistics.utils.StatisticsAuthorizationUtils;
import com.healingsam.angeljournal.user.statistics.utils.StatisticsChartBuilder;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

/**
 * 전체 계통 통계 서비스
 * <p>
 * 학교 보건일지의 증상 및 질환 통계를 조회하고 분석합니다.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class StatisticsService {

    private static final int TOP_ITEMS_LIMIT = 5;  // 차트에서 보여줄 상위 항목 개수

    // 성별 값: M(남), F(여), null(미지정)
    // M/F 외의 이상한 값도 null로 정규화됨
    private static final List<String> GENDER_VALUES =
        Collections.unmodifiableList(Arrays.asList("M", "F", null));
    private final FileUtils fileUtils;
    private final StatisticsChartBuilder statisticsChartBuilder;

    /**
     * stat_save 조회 결과 정보
     *
     * @param isManualInput 수기입력 여부 (regist_dt != update_dt)
     * @param statCnt       stat_save 테이블의 통계 수치
     */
    private record StatSaveInfo(boolean isManualInput, Integer statCnt) {

    }

    private final StatisticsMapper statisticsMapper;
    private final StatSaveMapper statSaveMapper;
    private final SchoolMapper schoolMapper;
    private final AuthUtils authUtils;
    private final MemberSchoolMapper memberSchoolMapper;
    private final StatisticsChartBuilder chartBuilder;  // Phase 2: 차트 생성 로직 분리
    private final StatisticsAuthorizationUtils statisticsAuthorizationUtils;

    /**
     * 전체 계통 통계 검색 (성능 최적화: 일괄 조회 + 메모리 처리)
     *
     * @param ao      인증 객체
     * @param request 검색 조건 (startYearMonth, endYearMonth, schoolOids, genderIncluded)
     * @return 카테고리별 그룹핑 통계 데이터 + 전체 기간 총합
     */
    public StatisticsSearchWrapperRes findStatistics(
        JwtAuthenticationFilter.AuthenticationObject ao, StatisticsSearchReq request) {
        long startTime = System.currentTimeMillis();

        // 1. 권한 체크 및 학교 필터링
//        Integer allowedSchoolOid = statisticsAuthorizationUtils.validateAndGetSchoolOid(
//            request.getSchoolOid(),
//            ao,
//            authUtils,
//            memberSchoolMapper
//        );
        request.setSchoolOid(request.getSchoolOid());

        // 2. 전체 카테고리 목록 조회
        List<SymptomCategoryRow> categories = statisticsMapper.selectSymptomCategories();

        // 3. 모든 증상 통계 일괄 조회 (school_oid, school_sub, flag 포함)
        List<SymptomStatisticsRow> allSymptomStats = statisticsMapper.selectAllSymptomStatistics(
            request);

        allSymptomStats.forEach(e -> e.setSymptomName(Constant.SC_USED.get(e.getCategoryCode())));

        // 수기 입력 모음
        List<StatSave> statSaveList = statSaveMapper.selectByCondition(request.getSchoolOid(),
                request.getStartYearMonth(), request.getEndYearMonth()).stream()
            .filter(e -> e.getSchoolSub().equals(request.getSchoolSub())).toList();

        long queryTime = System.currentTimeMillis();

        // 3-1. Worker 필터 적용 (workerIncluded=false인 경우 교직원 제외)
//        List<SymptomStatisticsRow> filteredSymptomStats =
//            request.getWorkerIncluded() != null && request.getWorkerIncluded() ? allSymptomStats
//                : allSymptomStats.stream().filter(e -> !e.getFlag().equals("W")).toList();

        // 3-3. 성별 필터 정규화
        Boolean normalizedGenderIncluded = normalizeGenderIncluded(request.getGenderIncluded());

        // 4. 테이블 행 생성 (request 파라미터에 따라 학교/부서 집계)
        // 성별 필터: genderIncluded=false이면 ALL 행만, true이면 M/F/ALL 모두
        List<StatisticRowRes> tableRows = buildRows(request, allSymptomStats, categories,
            statSaveList);

        // 4-1. 수기입력 데이터 조회 및 플래그 처리 (조회는 항상 수행)
        Map<String, StatSaveInfo> manualInputMap = getManualInputMapByRequest(request);
        addManualInputFlags(tableRows, manualInputMap);

        // 4-2. 각 행의 total 재계산 (addManualInputFlags 이후 total = count + manualInput)
        tableRows.forEach(row -> {
            int rowTotal = row.getCounts().values().stream()
                .mapToInt(StatisticRowRes.CategorizedCount::getTotal).sum();
            row.setTotal(rowTotal);
        });

        // 5. 차트 데이터 생성 (StatisticsChartBuilder로 위임)
        Map<String, Integer> categoryChart = chartBuilder.buildCategoryChart(allSymptomStats);
        Map<String, Map<String, Integer>> symptomCharts = chartBuilder.buildSymptomCharts(
            allSymptomStats);

        // 상세 증상 탑5 세팅
        List<SymptomDetailRankWrapper> symptomDetailRank = getSymptomDetailRank(request,
            symptomCharts);

        // 6. 월별 차트 데이터 생성 (StatisticsChartBuilder로 위임)
        List<MonthlyCategoryChartRes> monthlyCategoryCharts = chartBuilder.buildMonthlyCategoryCharts(
            allSymptomStats, request);
        Map<String, List<MonthlySymptomChartRes>> monthlySymptomCharts = chartBuilder.buildMonthlySymptomCharts(
            allSymptomStats, request);

        // 7. rowSummary 계산 (모든 행의 합계)
        List<StatisticRowRes> rowSummary = calculateRowSummary(tableRows, categories, request);

        long endTime = System.currentTimeMillis();
        log.info("[Statistics] 권한체크:{}ms, 통계조회:{}ms, 총합계:{}ms",
            queryTime - startTime,
            queryTime - startTime,
            endTime - startTime);

        // 성별 미사용의 경우 합계행만 포함
        if (request.getGenderIncluded() != null && !request.getGenderIncluded()) {
            tableRows = tableRows.stream().filter(e -> e.getGender().equals("ALL")).toList();
        }

        return StatisticsSearchWrapperRes.builder()
            .categories(categories)
            .rows(tableRows)
            .rowSummary(rowSummary)
            .categoryChart(categoryChart)
            .symptomCharts(symptomCharts)
            .monthlyCategoryCharts(monthlyCategoryCharts)
            .monthlySymptomCharts(monthlySymptomCharts)
            .useGender(request.getGenderIncluded())
            .symptomDetailRank(symptomDetailRank)
            .build();
    }

    private List<SymptomDetailRankWrapper> getSymptomDetailRank(StatisticsSearchReq request,
        Map<String, Map<String, Integer>> symptomCharts) {

        List<SymptomDetailRankWrapper> response = new ArrayList<>();

        String startDate = DateUtils.getFirstDateOfYYYYMM(request.getStartYearMonth());
        String endDate = DateUtils.getLastDateOfYYYYMM(request.getEndYearMonth());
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

        // 상위 5개 외 코드 목록
        Set<String> top5Codes = statisticsChartBuilder.top5ByInnerValue(symptomCharts).keySet();
        Set<String> otherCodes = new HashSet<>();
        for (String cd : Constant.SC_USED.keySet()) {
            if (!top5Codes.contains(cd)) {
                otherCodes.add(cd);
            }
        }

        // 그 외
        List<SymptomDetailRankRes> ranks = statisticsMapper.selectSymptomDetailRank(
            startDate, endDate, schoolOid, schoolSub, otherCodes.stream().toList());
        response.add(
            SymptomDetailRankWrapper.builder().symptomCategoryCode("그 외")
                .symptomCategoryName("그 외").list(ranks)
                .build());

        return response;
    }

    private List<StatisticRowRes> buildRows(StatisticsSearchReq request,
        List<SymptomStatisticsRow> rows, List<SymptomCategoryRow> categories,
        List<StatSave> statSaveList) {

        List<StatisticRowRes> result = new ArrayList<>();

        // 연월 목록
        List<String> ymList = DateUtils.getYearMonthRange(request.getStartYearMonth(),
            request.getEndYearMonth());

        for (String ym : ymList) {
            String year = ym.substring(0, 4);
            String month = ym.substring(4, 6);

            // 해당 연월 데이터 필터링
            List<SymptomStatisticsRow> ymFiltered = rows.stream()
                .filter(e -> e.getYear().equals(year) && e.getMonth().equals(month))
                .toList();

            StatisticRowRes row = new StatisticRowRes();

            int totalSum = 0;

            Map<String, Integer> sympSumMap = new HashMap<>();
            for (SymptomCategoryRow sr : categories) {
                sympSumMap.put(sr.getCategoryCode(), 0);
            }

            Map<String, StatisticRowRes.CategorizedCount> countMap = new HashMap<>();

            // 남성
            List<SymptomStatisticsRow> genderFiltered = ymFiltered.stream()
                .filter(e -> e.getGender().equals("M")).toList();

            row.setYear(year);
            row.setMonth(month);
            row.setGender("M");
            row.setRowKey(year + month + "-" + "Male");
            row.setRowLabel(year + month + " " + "남성");
            row.setSchoolOid(request.getSchoolOid());
            row.setSchoolSub(request.getSchoolSub());
            row.setTotal(genderFiltered.size());

            totalSum += genderFiltered.size();

            // 남성 - 계통별 집계 추가
            for (SymptomCategoryRow sym : categories) {

                List<SymptomStatisticsRow> symFiltered = genderFiltered.stream()
                    .filter(e -> e.getCategoryCode().equals(sym.getCategoryCode())).toList();

                CategorizedCount counts = CategorizedCount.builder()
                    .count(symFiltered.isEmpty() ? 0 : symFiltered.getFirst()
                        .getPatientCount()).build();

                sympSumMap.put(sym.getCategoryCode(),
                    sympSumMap.get(sym.getCategoryCode()) + (symFiltered.isEmpty() ? 0
                        : symFiltered.getFirst()
                            .getPatientCount()));

                countMap.put(sym.getCategoryCode(), counts);
            }

            row.setCounts(countMap);
            result.add(row);

            // 여성
            genderFiltered = ymFiltered.stream()
                .filter(e -> e.getGender().equals("F")).toList();

            row = new StatisticRowRes();
            row.setYear(year);
            row.setMonth(month);
            row.setGender("F");
            row.setRowKey(year + month + "-" + "Female");
            row.setRowLabel(year + month + " " + "여성");
            row.setSchoolOid(request.getSchoolOid());
            row.setSchoolSub(request.getSchoolSub());
            row.setTotal(genderFiltered.size());

            totalSum += genderFiltered.size();

            // 여성 - 계통별 집계 추가
            countMap = new HashMap<>();
            for (SymptomCategoryRow sym : categories) {

                List<SymptomStatisticsRow> symFiltered = genderFiltered.stream()
                    .filter(e -> e.getCategoryCode().equals(sym.getCategoryCode())).toList();

                sympSumMap.put(sym.getCategoryCode(),
                    sympSumMap.get(sym.getCategoryCode()) + (symFiltered.isEmpty() ? 0
                        : symFiltered.getFirst().getPatientCount()));

                StatisticRowRes.CategorizedCount counts = StatisticRowRes.CategorizedCount.builder()
                    .count(symFiltered.isEmpty() ? 0 : symFiltered.getFirst().getPatientCount())
                    .build();
                countMap.put(sym.getCategoryCode(), counts);
            }

            row.setCounts(countMap);
            result.add(row);

            // 합계 행
            row = new StatisticRowRes();
            row.setYear(year);
            row.setMonth(month);
            row.setGender("ALL");
            row.setRowKey(year + month + "-" + "ALL");
            row.setRowLabel(year + month + " " + "계");
            row.setSchoolOid(request.getSchoolOid());
            row.setSchoolSub(request.getSchoolSub());
            row.setTotal(totalSum);

            countMap = new HashMap<>();
            for (SymptomCategoryRow sym : categories) {

                StatisticRowRes.CategorizedCount counts = StatisticRowRes.CategorizedCount.builder()
                    .count(sympSumMap.get(sym.getCategoryCode()))
                    .build();
                countMap.put(sym.getCategoryCode(), counts);

                row.setCounts(countMap);
            }

            result.add(row);
        }

        return result;
    }

    /**
     * Request 파라미터에 따라 그룹핑 키 생성
     * <p>
     * Case 1: schoolOid=null → "ALL#{year}-{month}" (전체 학교 통합) Case 2: schoolOid!=null AND
     * schoolSub=null → "{schoolOid}#{year}-{month}" (학교별 부서 통합) Case 3: schoolOid!=null AND
     * schoolSub!=null → "{schoolOid}#{schoolSub}#{year}-{month}" (원본)
     *
     * @param schoolOid SQL에서 가져온 schoolOid
     * @param schoolSub SQL에서 가져온 schoolSub
     * @param year      년도
     * @param month     월
     * @param request   검색 요청
     * @return 그룹핑 키
     */
    private String buildGroupKey(
        Integer schoolOid,
        String schoolSub,
        String year,
        String month,
        StatisticsSearchReq request) {

        String schoolPart;
        if (request.getSchoolOid() == null) {
            // Case 1: 전체 학교 통합
            schoolPart = "ALL";
        } else if (request.getSchoolSub() == null) {
            // Case 2: 학교별 부서 통합
            schoolPart = String.valueOf(schoolOid);
        } else {
            // Case 3: 원본 유지
            schoolPart = schoolOid + "#" + schoolSub;
        }

        return schoolPart + "#" + year + "-" + month;
    }

    /**
     * Request 파라미터에 따라 schoolOid, schoolSub 정규화
     *
     * @param row     통계 행
     * @param request 검색 요청
     */
    private void normalizeSchoolInfo(
        StatisticRowRes row,
        StatisticsSearchReq request) {

        if (request.getSchoolOid() == null) {
            // Case 1: 전체 통합
            row.setSchoolOid(null);
            row.setSchoolSub(null);
        } else if (request.getSchoolSub() == null) {
            // Case 2: 부서 통합 (schoolSub만 null로 설정)
            row.setSchoolSub(null);
        }
        // Case 3: 원본 유지 (변경 없음)
    }

    /**
     * 년-월-성별 기준 테이블 행 생성 (allSymptomStats 기반) allSymptomStats에서 schoolOid, schoolSub별로 집계하여 카테고리 통계
     * 행 생성
     *
     * @param allSymptomStats 증상별 통계 데이터 (worker 필터 적용됨)
     * @param categories      전체 카테고리 목록
     * @param request         검색 요청 (학교/부서 필터링 기준)
     * @param genderIncluded  성별 구분 표시 여부 (true: M/F/ALL, false: ALL만)
     * @return 학교-년-월-성별 기준 행 genderIncluded=true: M 행, F 행, ALL 행 반환 genderIncluded=false: ALL 행만
     * 반환
     */
    private List<StatisticRowRes> buildTableRows(
        List<SymptomStatisticsRow> allSymptomStats,
        List<SymptomCategoryRow> categories,
        StatisticsSearchReq request,
        Boolean genderIncluded) {

        // 1. 모든 카테고리 목록 변환 (데이터에 없는 카테고리도 포함)
        Set<String> allCategories = categories.stream()
            .map(SymptomCategoryRow::getCategoryCode)
            .collect(Collectors.toSet());

        // 2. schoolOid-schoolSub-year-month-gender-categoryCode별로 집계
        Map<String, Map<String, StatisticRowRes>> yearMonthMap = new LinkedHashMap<>();

        for (SymptomStatisticsRow data : allSymptomStats) {
            Integer schoolOid = data.getSchoolOid();
            String schoolSub = data.getSchoolSub();
            String year = data.getYear();
            String month = data.getMonth();
            String rawGender = data.getGender();  // M, F, null
            String categoryCode = data.getCategoryCode();
            Integer count = data.getPatientCount();

            // M/F 외의 값은 null로 정규화 (이상한 값도 모두 null 처리)
            String gender = normalizeGender(rawGender);

            // Request 파라미터에 따라 그룹핑 키 생성 (학교/부서 통합 처리)
            String groupKey = buildGroupKey(schoolOid, schoolSub, year, month, request);
            Map<String, StatisticRowRes> monthData = yearMonthMap.computeIfAbsent(
                groupKey, k -> new LinkedHashMap<>());

            // 항상 gender별로 별도 행 생성 (M/F/null로 구분)
            String rowKey = gender;  // M, F, null
            StatisticRowRes row = monthData.computeIfAbsent(rowKey, k -> {
                Map<String, StatisticRowRes.CategorizedCount> counts = new HashMap<>();
                allCategories.forEach(cat -> counts.put(cat,
                    StatisticRowRes.CategorizedCount.builder()
                        .count(0)
                        .isManualInput(false)
                        .manualInput(0)
                        .total(0)
                        .build()));
                StatisticRowRes newRow = StatisticRowRes.builder()
                    .schoolOid(schoolOid)
                    .schoolSub(schoolSub)
                    .year(year)
                    .month(month)
                    .gender(gender)
                    .counts(counts)
                    .total(0)
                    .build();
                // Request 파라미터에 따라 school 정보 정규화
                normalizeSchoolInfo(newRow, request);
                return newRow;
            });
            StatisticRowRes.CategorizedCount existing = row.getCounts().get(categoryCode);
            row.getCounts().put(categoryCode,
                StatisticRowRes.CategorizedCount.builder()
                    .count(existing.getCount() + count)
                    .isManualInput(existing.getIsManualInput())
                    .manualInput(existing.getManualInput())
                    .total(existing.getTotal())
                    .build());
        }

        // 2-1. 누락된 년월 데이터 채우기 (빈 월은 0으로 표시)
        Set<String> actualYearMonths = new HashSet<>();
        for (SymptomStatisticsRow data : allSymptomStats) {
            actualYearMonths.add(data.getYear() + "-" + data.getMonth());
        }

        List<String> allYearMonths = DateUtils.getYearMonthRangeInclusive(
            request.getStartYearMonth(), request.getEndYearMonth());

        fillMissingMonths(yearMonthMap, allYearMonths, actualYearMonths, allCategories,
            request, allSymptomStats);

        // 3. 결과 행 생성 + total 계산 (년월 시간순으로 정렬)
        List<StatisticRowRes> rows = new ArrayList<>();

        // yearMonthMap에 있는 모든 groupKey를 순회
        for (Map.Entry<String, Map<String, StatisticRowRes>> entry : yearMonthMap.entrySet()) {
            Map<String, StatisticRowRes> monthData = entry.getValue();
            if (monthData == null || monthData.isEmpty()) {
                continue;
            }

            List<StatisticRowRes> tempRows = new ArrayList<>(monthData.values());

            // total 계산
            tempRows.forEach(row -> {
                int rowTotal = row.getCounts().values().stream()
                    .mapToInt(StatisticRowRes.CategorizedCount::getCount).sum();
                row.setTotal(rowTotal);
            });

            if (genderIncluded) {
                // Case A: genderIncluded=true → M 행, F 행, ALL 행 모두 반환

                // M, F 행만 rows에 추가 (null은 ALL 계산에 사용)
                for (StatisticRowRes row : tempRows) {
                    if ("M".equals(row.getGender()) || "F".equals(row.getGender())) {
                        rows.add(row);
                    }
                }

                // ALL 행 계산 (M + F + null 합산)
                StatisticRowRes allRow = createAggregatedRow(tempRows, allCategories, "ALL",
                    request);
                if (allRow != null) {
                    rows.add(allRow);
                }
            } else {
                // Case B: genderIncluded=false → ALL 행만 반환 (성별 구분 없음)
                StatisticRowRes allRow = createAggregatedRow(tempRows, allCategories, "ALL",
                    request);
                if (allRow != null) {
                    rows.add(allRow);
                }
            }
        }

        // 4. year, month 기준으로 시간순 정렬
        rows.sort((r1, r2) -> {
            // year 비교
            int yearCompare = r1.getYear().compareTo(r2.getYear());
            if (yearCompare != 0) {
                return yearCompare;
            }
            // month 비교
            int monthCompare = r1.getMonth().compareTo(r2.getMonth());
            if (monthCompare != 0) {
                return monthCompare;
            }
            // gender 비교 (M < F < ALL)
            String g1 = r1.getGender();
            String g2 = r2.getGender();
            if ("M".equals(g1) && !"M".equals(g2)) {
                return -1;
            }
            if ("F".equals(g1) && "ALL".equals(g2)) {
                return -1;
            }
            if ("ALL".equals(g1) && !"ALL".equals(g2)) {
                return 1;
            }
            return 0;
        });

        return rows;
    }

    /**
     * 누락된 년월 데이터 채우기 (빈 월은 0으로 표시) 실제 데이터가 없는 월에 대해 yearMonthMap에 빈 행을 추가
     *
     * @param yearMonthMap     년월별 행 맵 (수정됨)
     * @param allYearMonths    전체 년월 범위 (startYearMonth ~ endYearMonth)
     * @param actualYearMonths 실제 데이터가 있는 년월 집합
     * @param allCategories    전체 카테고리 목록
     * @param request          검색 요청 (school 정보, groupKey 생성용)
     * @param allSymptomStats  전체 증상 통계 데이터 (schoolOid/schoolSub 정보용)
     */
    private void fillMissingMonths(
        Map<String, Map<String, StatisticRowRes>> yearMonthMap,
        List<String> allYearMonths,
        Set<String> actualYearMonths,
        Set<String> allCategories,
        StatisticsSearchReq request,
        List<SymptomStatisticsRow> allSymptomStats) {

        for (String yearMonth : allYearMonths) {
            if (!actualYearMonths.contains(yearMonth)) {
                String[] parts = yearMonth.split("-");
                String year = parts[0];
                String month = parts[1];

                // 누락된 년월에 대해서도 yearMonthMap에 행 추가
                // schoolOid/schoolSub는 allSymptomStats에서 첫 번째 항목을 사용
                Integer schoolOid = allSymptomStats.isEmpty() ? request.getSchoolOid()
                    : allSymptomStats.get(0).getSchoolOid();
                String schoolSub = allSymptomStats.isEmpty() ? request.getSchoolSub()
                    : allSymptomStats.get(0).getSchoolSub();

                String groupKey = buildGroupKey(schoolOid, schoolSub, year, month, request);
                Map<String, StatisticRowRes> monthData = yearMonthMap.computeIfAbsent(groupKey,
                    k -> new LinkedHashMap<>());

                // gender별 빈 행 생성 (M, F, null) - 상수 사용으로 중복 제거
                for (String gender : GENDER_VALUES) {
                    String rowKey = gender;
                    if (!monthData.containsKey(rowKey)) {
                        Map<String, StatisticRowRes.CategorizedCount> counts = new HashMap<>();
                        allCategories.forEach(cat -> counts.put(cat,
                            StatisticRowRes.CategorizedCount.builder()
                                .count(0)
                                .isManualInput(false)
                                .manualInput(0)
                                .total(0)
                                .build()));
                        StatisticRowRes newRow = StatisticRowRes.builder()
                            .schoolOid(schoolOid)
                            .schoolSub(schoolSub)
                            .year(year)
                            .month(month)
                            .gender(gender)
                            .counts(counts)
                            .total(0)
                            .build();
                        normalizeSchoolInfo(newRow, request);
                        monthData.put(rowKey, newRow);
                    }
                }
            }
        }
    }

    /**
     * 모든 성별 데이터를 합산하여 집계 행 생성 (M + F + null의 모든 데이터를 합산)
     *
     * @param tempRows      임시 행 목록 (gender별로 분리된 데이터)
     * @param allCategories 전체 카테고리 목록
     * @param genderValue   집계 행의 gender 값 (보통 "ALL")
     * @param request       검색 요청 (school 정보 정규화용)
     * @return 집계된 행, 또는 tempRows가 비어있으면 null
     */
    private StatisticRowRes createAggregatedRow(
        List<StatisticRowRes> tempRows,
        Set<String> allCategories,
        String genderValue,
        StatisticsSearchReq request) {

        if (tempRows.isEmpty()) {
            return null;
        }

        StatisticRowRes firstRow = tempRows.get(0);

        // 모든 카테고리의 카운트를 0으로 초기화
        Map<String, StatisticRowRes.CategorizedCount> allCounts = new HashMap<>();
        allCategories.forEach(cat -> allCounts.put(cat,
            StatisticRowRes.CategorizedCount.builder()
                .count(0)
                .isManualInput(false)
                .manualInput(0)
                .total(0)
                .build()));

        // 모든 성별(M/F/null)의 데이터를 합산
        for (StatisticRowRes row : tempRows) {
            for (Map.Entry<String, StatisticRowRes.CategorizedCount> entry : row.getCounts()
                .entrySet()) {
                StatisticRowRes.CategorizedCount existing = allCounts.get(entry.getKey());
                StatisticRowRes.CategorizedCount current = entry.getValue();
                allCounts.put(entry.getKey(),
                    StatisticRowRes.CategorizedCount.builder()
                        .count(existing.getCount() + current.getCount())
                        .isManualInput(existing.getIsManualInput() || current.getIsManualInput())
                        .manualInput(existing.getManualInput() + current.getManualInput())
                        .total(existing.getTotal() + current.getTotal())
                        .build());
            }
        }

        int allTotal = allCounts.values().stream()
            .mapToInt(StatisticRowRes.CategorizedCount::getTotal).sum();

        StatisticRowRes allRow = StatisticRowRes.builder()
            .schoolOid(firstRow.getSchoolOid())
            .schoolSub(firstRow.getSchoolSub())
            .year(firstRow.getYear())
            .month(firstRow.getMonth())
            .gender(genderValue)
            .counts(allCounts)
            .total(allTotal)
            .build();

        // Request 파라미터에 따라 school 정보 정규화
        normalizeSchoolInfo(allRow, request);

        return allRow;
    }

    // Phase 2: 차트 생성 메서드들은 StatisticsChartBuilder로 이동됨
    // - buildCategoryChart()
    // - buildSymptomCharts()
    // - buildMonthlyCategoryCharts()
    // - buildMonthlySymptomCharts()
    // - extractTopNWithEtc()

    /**
     * 성별 정규화: M/F만 유효, 그 외는 모두 null로 처리
     * <p>
     * DB에서 들어오는 이상한 값들(예: 'X', '', 공백 등)을 명시적으로 null로 정규화 이를 통해 데이터 손실 없이 이상 값들도 수집됨
     *
     * @param rawGender DB에서 조회한 원본 성별 값
     * @return 정규화된 성별 (M, F, 또는 null)
     */
    private String normalizeGender(String rawGender) {
        if ("M".equals(rawGender) || "F".equals(rawGender)) {
            return rawGender;
        }

        // M/F 외의 모든 값(null, 빈값, 이상한 값 등)을 null로 통일
        // 이상 값이 있으면 로그로 기록
        if (rawGender != null && !rawGender.isEmpty()) {
            log.warn("[Statistics] Unexpected gender value detected: '{}', normalizing to null",
                rawGender);
        }

        return null;
    }

    /**
     * Flag 정규화: ES→S, EP→W 변환
     * <p>
     * 외부학생(ES)을 학생(S)으로, 외부인(EP)을 교직원(W)으로 그룹핑 통계 집계 시 같은 카테고리로 처리
     *
     * @param flag 원본 flag (S, W, ES, EP)
     * @return 정규화된 flag (S 또는 W)
     */
    private String normalizeFlag(String flag) {
        if ("ES".equals(flag)) {
            return "S";  // 외부학생 → 학생
        }
        if ("EP".equals(flag)) {
            return "W";  // 외부인 → 교직원
        }
        return flag;  // S, W는 그대로
    }

    /**
     * Worker 필터링 (workerIncluded=false인 경우 교직원 제외) workerIncluded=false이면 학생(S, ES)만 포함
     * workerIncluded=true이면 모든 데이터 포함
     *
     * @param rows           SQL 조회 결과
     * @param workerIncluded 교직원 포함 여부
     * @return 필터된 데이터 (workerIncluded=null 또는 true면 원본, false면 학생만)
     */
    private List<SymptomStatisticsRow> filterByWorker(
        List<SymptomStatisticsRow> rows,
        Boolean workerIncluded) {

        // workerIncluded=null 또는 true이면 모든 데이터 반환
        if (workerIncluded == null || workerIncluded) {
            return rows;
        }

        // workerIncluded=false이면 학생만 반환 (S, ES만 포함)
        return rows.stream()
            .filter(row -> !"W".equals(row.getFlag()))
            .collect(Collectors.toList());
    }

    /**
     * 성별 필터링 (genderIncluded=false인 경우 성별 구분 제외) genderIncluded=false이면 성별 구분 없이 ALL 행만 표시
     * genderIncluded=true이면 M/F/ALL 3가지 행 모두 표시
     * <p>
     * NOTE: 차트 데이터나 다른 데이터는 영향 없음. buildTableRows()에서 처리됨
     *
     * @param genderIncluded 성별 구분 표시 여부
     * @return 성별 포함 여부 (필터링에 사용할 값)
     */
    private Boolean normalizeGenderIncluded(Boolean genderIncluded) {
        // genderIncluded가 null이면 기본값 true (성별 구분)
        return genderIncluded == null ? true : genderIncluded;
    }

    /**
     * request 조건에 따라 stat_save 합산 조회하여 수기입력 정보 Map 생성 isManualInput: SQL에서 MAX(stat_cnt > 0)로 판단
     * (1=true, 0=false) Map: key = "{year}#{month}#{gender}#{sympCatcode}", value =
     * StatSaveInfo(isManualInput, totalStatCnt)
     *
     * @param request 검색 조건 (schoolOid, schoolSub, genderIncluded, startYearMonth, endYearMonth)
     * @return 수기입력 데이터 정보 맵
     */
    private Map<String, StatSaveInfo> getManualInputMapByRequest(StatisticsSearchReq request) {

        Map<String, StatSaveInfo> manualInputMap = new HashMap<>();

        // stat_save 조건별 합산 조회
        List<StatSaveAggregateRow> aggregates = statSaveMapper.selectAggregatedByCondition(request);

        // Map 생성: SQL에서 조회한 isManualInput 값 사용 (1=true, 0=false)
        for (StatSaveAggregateRow row : aggregates) {
            String key = buildStatSaveKey(
                row.getYear(),
                row.getMonth(),
                row.getGender(),
                row.getSympCatcode()
            );
            // SQL에서 조회한 isManualInput 값 사용 (1=true, 0=false)
            boolean isManualInput = row.getIsManualInput() != null && row.getIsManualInput() == 1;
            manualInputMap.put(key, new StatSaveInfo(isManualInput, row.getTotalStatCnt()));
        }

        return manualInputMap;
    }

    /**
     * stat_save key 생성 형식: {year}#{month}#{gender}#{sympCatcode} (schoolOid, schoolSub는 request 조건에
     * 따라 합산되므로 키에서 제외)
     */
    private String buildStatSaveKey(
        String year,
        String month,
        String gender,
        String sympCatcode) {

        String genderValue = gender != null ? gender : "null";
        return String.format("%s#%s#%s#%s",
            year, month, genderValue, sympCatcode);
    }

    /**
     * tableRows의 수기입력 정보 설정 (isManualInput, manualInput, total) manualInputMap을 기반으로 각 행의 카테고리에
     * 수기입력 정보 설정
     *
     * @param tableRows      통계 행 목록
     * @param manualInputMap stat_save 기반 수기입력 정보 맵 (조건별 합산)
     */
    private void addManualInputFlags(
        List<StatisticRowRes> tableRows,
        Map<String, StatSaveInfo> manualInputMap) {

        for (StatisticRowRes row : tableRows) {
            Map<String, StatisticRowRes.CategorizedCount> counts = row.getCounts();

            // 각 카테고리에 대해 수기입력 정보 설정
            counts.forEach((categoryCode, categorizedCount) -> {
                // gender="ALL"인 경우 M/F/null 모두에서 수기입력 합산
                if ("ALL".equals(row.getGender())) {
                    int totalManualInput = 0;
                    boolean hasManualInput = false;

                    // M, F, null 세 군데 모두 조회해서 합산
                    for (String gender : Arrays.asList("M", "F", null)) {
                        String key = buildStatSaveKey(
                            row.getYear(),
                            row.getMonth(),
                            gender,
                            categoryCode
                        );

                        StatSaveInfo info = manualInputMap.get(key);
                        if (info != null) {
                            totalManualInput += (info.statCnt() != null ? info.statCnt() : 0);
                            hasManualInput = hasManualInput || info.isManualInput();
                        }
                    }

                    categorizedCount.setIsManualInput(hasManualInput);
                    categorizedCount.setManualInput(totalManualInput);
                } else {
                    // gender="M" 또는 "F"인 경우 해당 성별 데이터만 조회
                    String key = buildStatSaveKey(
                        row.getYear(),
                        row.getMonth(),
                        row.getGender(),
                        categoryCode
                    );

                    StatSaveInfo info = manualInputMap.get(key);
                    if (info != null) {
                        categorizedCount.setIsManualInput(info.isManualInput());
                        categorizedCount.setManualInput(
                            info.statCnt() != null ? info.statCnt() : 0);
                    } else {
                        categorizedCount.setIsManualInput(false);
                        categorizedCount.setManualInput(0);
                    }
                }

                // total 계산
                int count = categorizedCount.getCount() != null ? categorizedCount.getCount() : 0;
                int manual =
                    categorizedCount.getManualInput() != null ? categorizedCount.getManualInput()
                        : 0;
                categorizedCount.setTotal(count + manual);
            });
        }
    }

    /**
     * 학교의 허용된 schoolSub 값인지 검증
     *
     * @param schoolOid 학교 OID
     * @param schoolSub 검증할 학교 구분 (K, E, M, H, U)
     * @throws CommonException 학교를 찾을 수 없거나 schoolSub가 허용되지 않은 값인 경우
     */
    private void validateSchoolSub(Integer schoolOid, String schoolSub) {
        // 1. Fetch school entity
        School school = schoolMapper.selectByOid(schoolOid)
            .orElseThrow(() -> new CommonException(ExceptionCode.SCHOOL_NOT_FOUND));

        // 2. Check if school exists (already handled by orElseThrow)

        // 3. Get allowed schoolSub values (comma-separated string)
        String allowedSchoolSubs = school.getType().equals("A") ? school.getSchoolSub() :
            school.getType();

        // 4. Handle edge case: null or empty schoolSub in database
        if (allowedSchoolSubs == null || allowedSchoolSubs.trim().isEmpty()) {
            log.error("School {} has no schoolSub configured", schoolOid);
            throw new CommonException(ExceptionCode.SCHOOL_SUB_NOT_CONFIGURED);
        }

        // 5. Split and validate
        String[] allowedValues = allowedSchoolSubs.split(",");
        boolean isValid = Arrays.stream(allowedValues)
            .map(String::trim)
            .anyMatch(allowed -> allowed.equals(schoolSub));

        // 6. Throw exception if invalid
        if (!isValid) {
            log.warn("Invalid schoolSub '{}' for school {}. Allowed: {}",
                schoolSub, schoolOid, allowedSchoolSubs);
            throw new CommonException(ExceptionCode.INVALID_SCHOOL_SUB);
        }
    }

    /**
     * 통계 데이터 수기입력 수정 (배치)
     *
     * @param ao      인증 객체
     * @param request 수정 요청
     */
    @Transactional
    public void updateManualStatistics(
        JwtAuthenticationFilter.AuthenticationObject ao,
        ManualStatUpdateReq request) {

        // 1. 권한 검증 + 학교 필터링
//        Integer allowedSchoolOid = statisticsAuthorizationUtils.validateAndGetSchoolOid(
//            null,
//            ao,
//            authUtils,
//            memberSchoolMapper
//        );
//
//        // 2. 요청 데이터의 schoolOid가 권한 범위 내인지 검증
//        Set<Integer> requestSchoolOids = request.getUpdateList().stream()
//            .map(ManualStatUpdateReq.StatUpdateItem::getSchoolOid)
//            .collect(Collectors.toSet());
//
//        for (Integer schoolOid : requestSchoolOids) {
//            if (allowedSchoolOid != null && !allowedSchoolOid.equals(schoolOid)) {
//                throw new CommonException(ExceptionCode.INVALID_AUTHORIZATION);
//            }
//        }

        // 3. stat_save에 저장/수정
        Integer memberId = ao.getMember().getOid();
        LocalDateTime now = LocalDateTime.now();

        for (ManualStatUpdateReq.StatUpdateItem item : request.getUpdateList()) {
            // Validate schoolSub before processing
            validateSchoolSub(item.getSchoolOid(), item.getSchoolSub());

            StatSave statSave = StatSave.builder()
                .schoolOid(item.getSchoolOid())
                .schoolSub(item.getSchoolSub())
                .year(item.getYear())
                .month(item.getMonth())
                .gender(item.getGender())
                .sympCatcode(item.getSympCatcode())
                .statCnt(item.getStatCnt())
                .updateMemoid(memberId)
                .updateDt(now)
                .build();

            statSaveMapper.insertOrUpdate(statSave);
        }

        log.info("[Statistics] {}명이 {}건의 통계를 수기입력으로 수정",
            memberId, request.getUpdateList().size());
    }

    /**
     * 모든 행의 합계를 성별별로 계산하여 rowSummary List 생성 - genderIncluded=true: M, F, ALL 순서로 3개 반환 -
     * genderIncluded=false: ALL만 반환 - rows 필드와 마찬가지로 없는 카테고리는 0으로 채움
     *
     * @param tableRows  테이블 행 목록 (buildTableRows에서 생성)
     * @param categories 모든 카테고리 목록 (0 값 채우기용)
     * @param request    검색 요청 (genderIncluded, schoolOid 정규화 값 사용)
     * @return 합계 행 목록 (genderIncluded에 따라 1개 또는 3개), 빈 rows인 경우 빈 List 반환
     */
    private List<StatisticRowRes> calculateRowSummary(
        List<StatisticRowRes> tableRows,
        List<SymptomCategoryRow> categories,
        StatisticsSearchReq request) {

        List<StatisticRowRes> summaryList = new ArrayList<>();

        // 빈 데이터셋 체크
        if (tableRows == null || tableRows.isEmpty()) {
            return summaryList;
        }

        Boolean genderIncluded = request.getGenderIncluded();
        if (genderIncluded == null) {
            genderIncluded = true;  // 기본값
        }

        if (genderIncluded) {
            // M, F, ALL 순서로 생성
            summaryList.add(createGenderSummary(tableRows, categories, request, "M"));
            summaryList.add(createGenderSummary(tableRows, categories, request, "F"));
            summaryList.add(createGenderSummary(tableRows, categories, request, "ALL"));
        } else {
            // ALL만 생성
            summaryList.add(createGenderSummary(tableRows, categories, request, "ALL"));
        }

        return summaryList;
    }

    /**
     * 특정 성별의 rowSummary 행 생성 targetGender에 해당하는 rows만 필터링하여 합계 계산
     *
     * @param tableRows    전체 테이블 행 목록
     * @param categories   모든 카테고리 목록
     * @param request      검색 요청
     * @param targetGender 대상 성별 ("M", "F", "ALL")
     * @return 성별별 합계 행
     */
    private StatisticRowRes createGenderSummary(
        List<StatisticRowRes> tableRows,
        List<SymptomCategoryRow> categories,
        StatisticsSearchReq request,
        String targetGender) {

        // 1. 카테고리별 합계 초기화
        Map<String, StatisticRowRes.CategorizedCount> summaryCounts = new LinkedHashMap<>();
        categories.forEach(category -> {
            summaryCounts.put(category.getCategoryCode(),
                StatisticRowRes.CategorizedCount.builder()
                    .count(0)
                    .isManualInput(false)
                    .manualInput(0)
                    .total(0)
                    .build());
        });

        // 2. targetGender에 해당하는 rows 필터링 및 합산
        Boolean genderIncluded = request.getGenderIncluded();
        if (genderIncluded == null) {
            genderIncluded = true;  // 기본값
        }

        for (StatisticRowRes row : tableRows) {
            boolean shouldInclude;
            if ("ALL".equals(targetGender)) {
                shouldInclude = "ALL".equals(row.getGender());
            } else {
                // M 또는 F인 경우: 해당 gender만 합산
                shouldInclude = targetGender.equals(row.getGender());
            }

            if (shouldInclude) {
                for (SymptomCategoryRow category : categories) {
                    String categoryKey = category.getCategoryCode();
                    StatisticRowRes.CategorizedCount rowCount = row.getCounts().get(categoryKey);
                    StatisticRowRes.CategorizedCount summaryCount = summaryCounts.get(categoryKey);

                    if (rowCount != null) {
                        summaryCounts.put(categoryKey,
                            StatisticRowRes.CategorizedCount.builder()
                                .count(summaryCount.getCount() + rowCount.getCount())
                                .isManualInput(
                                    summaryCount.getIsManualInput() || rowCount.getIsManualInput())
                                .manualInput(
                                    summaryCount.getManualInput() + rowCount.getManualInput())
                                .total(summaryCount.getTotal() + rowCount.getTotal())
                                .build());
                    }
                }
            }
        }

        // 3. total 계산
        int totalSum = summaryCounts.values().stream()
            .mapToInt(StatisticRowRes.CategorizedCount::getTotal)
            .sum();

        // 4. rowSummary 행 생성
        return StatisticRowRes.builder()
            .schoolOid(request.getSchoolOid())
            .schoolSub(null)   // 합계이므로 null
            .year(null)        // 합계이므로 null
            .month(null)       // 합계이므로 null
            .gender(targetGender)
            .counts(summaryCounts)
            .total(totalSum)
            .build();
    }

    /**
     * 통계 데이터 수기입력 삭제 (조건 기반)
     *
     * @param ao      인증 객체
     * @param request 삭제 요청
     */
    @Transactional
    public void deleteManualStatistics(
        JwtAuthenticationFilter.AuthenticationObject ao,
        ManualStatDeleteReq request) {

        // 1. 권한 검증 + 학교 필터링
//        Integer allowedSchoolOid = statisticsAuthorizationUtils.validateAndGetSchoolOid(
//            request.getSchoolOid(),
//            ao,
//            authUtils,
//            memberSchoolMapper
//        );

        // 2. schoolSub 검증
//        validateSchoolSub(allowedSchoolOid, request.getSchoolSub());

        // 3. stat_save 삭제
        int deletedCount = statSaveMapper.deleteByCondition(
            request.getSchoolOid(),
            request.getSchoolSub(),
            request.getStartYear(),
            request.getStartMonth(),
            request.getEndYear(),
            request.getEndMonth(),
            request.getGenderIncluded()
        );

        log.info("[Statistics] {}명이 {}건의 수기입력 통계를 삭제",
            ao.getMember().getOid(), deletedCount);
    }

    // 엑셀 다운로드
    public byte[] downloadExcel(StatisticsSearchReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        try {
            String fileName = "전체_계통_집계.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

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

            if (request.getStartYearMonth() != null && request.getEndYearMonth() != null
                && !request.getStartYearMonth().isEmpty() && !request.getEndYearMonth().isEmpty()) {
                period += DateUtils.getFirstDateOfYYYYMM(request.getStartYearMonth()) + " ~ "
                    + DateUtils.getLastDateOfYYYYMM(request.getEndYearMonth());
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            StatisticsSearchWrapperRes data = findStatistics(ao, request);

            List<String> codes = Constant.SC_CODE_ORDER;

            int row = 5;
            for (int i = 1; i <= data.getRows().size(); i++) {

                StatisticRowRes rowData = data.getRows().get(i - 1);

                Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

                // 학년도
                sheetRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getYear());

                // 월별
                sheetRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getMonth() + "월");

                // 성별
                sheetRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getGender().equals("M") ? "남성"
                        : rowData.getGender().equals("F") ? "여성"
                            : rowData.getGender().equals("ALL") ? "계" : "기타");

                // 계통별 집계
                for (int j = 0; j < codes.size(); j++) {
                    sheetRow.getCell(j + 3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(rowData.getCounts().get(codes.get(j)).getCount());
                }

                // 계
                sheetRow.getCell(ExcelUtils.getColumnIndex("T"),
                        Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getTotal());

                row++;
            }

            // 합계
            List<StatisticRowRes> summary = data.getRowSummary();

            for (StatisticRowRes summaryRow : summary) {

                Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

                // 성별
                sheetRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(summaryRow.getGender().equals("M") ? "남성"
                        : summaryRow.getGender().equals("F") ? "여성"
                            : summaryRow.getGender().equals("ALL") ? "총 계" : "기타");

                // 계통
                for (int j = 0; j < codes.size(); j++) {
                    sheet.getRow(row).getCell(j + 3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                        .setCellValue(summaryRow.getCounts().get(codes.get(j)).getCount());
                }

                // 계
                sheetRow.getCell(ExcelUtils.getColumnIndex("T"),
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
