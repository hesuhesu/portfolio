package com.healingsam.angeljournal.owner.adminsettings.treatment.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.SchoolUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.req.AdminTreatmentSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.*;
import com.healingsam.angeljournal.owner.adminsettings.treatment.enums.TreatmentCategoryType;
import com.healingsam.angeljournal.owner.adminsettings.treatment.mapper.AdminTreatmentMapper;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.statistics.common.enums.TransferType;
import com.healingsam.angeljournal.user.statistics.hospital.dto.req.HospitalTransferStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferRowRes;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferStatisticsWrapperRes;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.*;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * 관리자 기간별 처치 누적 집계 서비스
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional(readOnly = true)
public class AdminTreatmentService {

    private final AdminTreatmentMapper mapper;

    /**
     * 기본 처치 코드 맵
     */
    private static final Map<String, String> TREATMENT_CODE_MAP = Map.of(
        "A", "드레싱",
        "B", "냉찜질",
        "C", "온찜질",
        "D", "보건지도",
        "E", "침상안정",
        "F", "건강상담",
        "G", "병원이송",
        "J", "V/S측정",
        "N", "통증척도"
    );

    /**
     * 학교급 정렬 순서
     */
    private static final List<String> SCHOOL_SUB_ORDER = List.of("K", "E", "M", "H", "S", "W");
    private final FileUtils fileUtils;

    /**
     * 기간별 처치 누적 집계 조회
     */
    public AdminTreatmentSearchWrapperRes findTreatmentStats(AdminTreatmentSearchReq request) {
        // 날짜 검증
        request.setDateOrder();

        // 1. 방문자수 조회
        List<VisitorCountDto> visitorCounts = mapper.selectVisitorsBySchoolSub(
            request.getStartDateFormatted(),
            request.getEndDateFormatted()
        );
        Map<String, Integer> visitorsBySchoolSub = convertVisitorCountToMap(visitorCounts);

        // 2. 기본 처치 통계 조회
        List<BasicTreatmentStatDto> basicTreatmentCounts = mapper.selectBasicTreatmentStats(
            request.getStartDateFormatted(),
            request.getEndDateFormatted()
        );

        // 3. 의약품 목록 조회
        List<MedicineInfoDto> medicines = mapper.selectMedicineList(
            request.getStartDateFormatted(),
            request.getEndDateFormatted(),
            request.getCategory().toString()
        );

        // 4. 의약품 통계 조회
        List<MedicineStatDto> medicineCounts = mapper.selectMedicineStats(
            request.getStartDateFormatted(),
            request.getEndDateFormatted(),
            request.getCategory().toString()
        );

        // 5. 데이터 가공
        List<TreatmentStatDataRes> treatmentStats = new ArrayList<>();

        // 5-1. 기본 처치 통계 가공
        treatmentStats.addAll(
            buildBasicTreatmentStats(basicTreatmentCounts, visitorsBySchoolSub)
        );

        // 5-2. 의약품 통계 가공
        treatmentStats.addAll(
            buildMedicineStats(medicines, medicineCounts, visitorsBySchoolSub)
        );

        // 6. 가나다순 정렬
        treatmentStats.sort(Comparator.comparing(TreatmentStatDataRes::getName));

        // 7. 합계 계산
        TreatmentStatSummaryRes summary = calculateSummary(treatmentStats, visitorsBySchoolSub);

        // 8. 응답 구성
        return AdminTreatmentSearchWrapperRes.from(visitorsBySchoolSub, treatmentStats, summary);
    }

    /**
     * 방문자수를 Map으로 변환
     */
    private Map<String, Integer> convertVisitorCountToMap(List<VisitorCountDto> visitorCounts) {
        Map<String, Integer> map = new LinkedHashMap<>();

        // 정렬 순서대로 초기화
        for (String schoolSub : SCHOOL_SUB_ORDER) {
            map.put(schoolSub, 0);
        }

        // 합계
        int allCount = 0;

        // 데이터 병합
        for (VisitorCountDto dto : visitorCounts) {
            map.put(dto.getSchoolSub(), dto.getVisitCnt());
            allCount += dto.getVisitCnt();
        }

        map.put("ALL", allCount);

        return map;
    }

    /**
     * 기본 처치 통계 빌드
     */
    private List<TreatmentStatDataRes> buildBasicTreatmentStats(
        List<BasicTreatmentStatDto> basicTreatmentCounts,
        Map<String, Integer> visitorsBySchoolSub) {

        List<TreatmentStatDataRes> result = new ArrayList<>();

        // treat_cd별로 그룹화
        Map<String, List<BasicTreatmentStatDto>> groupByTreatCd = new LinkedHashMap<>();
        for (BasicTreatmentStatDto stat : basicTreatmentCounts) {
            groupByTreatCd.computeIfAbsent(stat.getTreatCd(), k -> new ArrayList<>()).add(stat);
        }

        // treat_cd 정렬 순서대로 처리
        List<String> treatCdOrder = List.of("A", "B", "C", "D", "E", "F", "G", "J", "N");
        for (String treatCd : treatCdOrder) {
            if (!groupByTreatCd.containsKey(treatCd)) {
                continue;
            }

            String treatmentName = TREATMENT_CODE_MAP.get(treatCd);
            Map<String, SchoolSubStatRes> schoolSubStats = new LinkedHashMap<>();

            // 각 학교급별로 데이터 처리
            for (BasicTreatmentStatDto stat : groupByTreatCd.get(treatCd)) {
                schoolSubStats.put(
                    stat.getSchoolSub(),
                    SchoolSubStatRes.of(
                        stat.getCount(),
                        getTotalCountForSchoolSub(basicTreatmentCounts, stat.getSchoolSub()),
                        visitorsBySchoolSub.get(stat.getSchoolSub())
                    )
                );
            }

            result.add(
                TreatmentStatDataRes.forBasicTreatment(treatCd, treatmentName, schoolSubStats));
        }

        return result;
    }

    /**
     * 의약품 통계 빌드
     */
    private List<TreatmentStatDataRes> buildMedicineStats(
        List<MedicineInfoDto> medicines,
        List<MedicineStatDto> medicineCounts,
        Map<String, Integer> visitorsBySchoolSub) {

        List<TreatmentStatDataRes> result = new ArrayList<>();

        // 의약품별로 처리
        for (MedicineInfoDto medicine : medicines) {
            String category = "DRUG".equals(medicine.getType())
                ? TreatmentCategoryType.DRUG.name()
                : TreatmentCategoryType.QUASI.name();

            Map<String, SchoolSubStatRes> schoolSubStats = new LinkedHashMap<>();

            // 각 학교급별로 데이터 처리
            for (String schoolSub : SCHOOL_SUB_ORDER) {
                Integer count = medicineCounts.stream()
                    .filter(m -> m.getMedicineOid().equals(medicine.getOid())
                        && schoolSub.equals(m.getSchoolSub()))
                    .mapToInt(MedicineStatDto::getCount)
                    .sum();

                if (count > 0) {
                    schoolSubStats.put(
                        schoolSub,
                        SchoolSubStatRes.of(
                            count,
                            getTotalMedicineCountForSchoolSub(medicineCounts, schoolSub),
                            visitorsBySchoolSub.get(schoolSub)
                        )
                    );
                }
            }

            result.add(TreatmentStatDataRes.forMedicine(category, medicine, schoolSubStats));
        }

        return result;
    }

    /**
     * 특정 학교급의 전체 기본 처치 횟수 조회
     */
    private Integer getTotalCountForSchoolSub(
        List<BasicTreatmentStatDto> basicTreatmentCounts,
        String schoolSub) {
        return basicTreatmentCounts.stream()
            .filter(s -> schoolSub.equals(s.getSchoolSub()))
            .mapToInt(BasicTreatmentStatDto::getCount)
            .sum();
    }

    /**
     * 특정 학교급의 전체 의약품 처치 횟수 조회
     */
    private Integer getTotalMedicineCountForSchoolSub(
        List<MedicineStatDto> medicineCounts,
        String schoolSub) {
        return medicineCounts.stream()
            .filter(m -> schoolSub.equals(m.getSchoolSub()))
            .mapToInt(MedicineStatDto::getCount)
            .sum();
    }

    /**
     * 합계 계산
     */
    private TreatmentStatSummaryRes calculateSummary(
        List<TreatmentStatDataRes> treatmentStats,
        Map<String, Integer> visitorsBySchoolSub) {

        Map<String, SchoolSubStatRes> summaryStats = new LinkedHashMap<>();

        // 각 학교급별로 합계 계산
        for (String schoolSub : SCHOOL_SUB_ORDER) {
            Integer totalCount = 0;
            Integer visitorCount = visitorsBySchoolSub.get(schoolSub);

            // 모든 처치의 횟수 합산
            for (TreatmentStatDataRes stat : treatmentStats) {
                if (stat.getSchoolSubStats().containsKey(schoolSub)) {
                    totalCount += stat.getSchoolSubStats().get(schoolSub).getCount();
                }
            }

            // 방문대비% 계산: 합계 / 방문자수
            double visitPercent = (visitorCount > 0)
                ? Math.round(((double) totalCount / visitorCount) * 1000.0) / 10.0
                : 0.0;

            summaryStats.put(
                schoolSub,
                SchoolSubStatRes.builder()
                    .count(totalCount)
                    .countPercent(100.0) // 합계는 항상 100%
                    .visitPercent(visitPercent)
                    .build());
        }

        return TreatmentStatSummaryRes.from(summaryStats);
    }

    //    // 엑셀 다운로드
    public byte[] downloadExcel(AdminTreatmentSearchReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        try {
            String fileName = "기간별_처치_누적_집계.xlsx";

            Resource excel = fileUtils.loadFile("/excelTemplate/", fileName);

            Workbook workbook = new XSSFWorkbook(excel.getInputStream());

            Sheet sheet = workbook.getSheetAt(0);

            AdminTreatmentSearchWrapperRes data = findTreatmentStats(request);

            // 접속자 데이터
            Map<String, Integer> visitorsBySchoolSub = data.getVisitorsBySchoolSub();

            // 금일 접속자
            ExcelUtils.getNullableCell(sheet, 1, ExcelUtils.getColumnIndex("A"))
                .setCellValue(
                    visitorsBySchoolSub.get("ALL") == null ? "0"
                        : visitorsBySchoolSub.get("ALL").toString());

            // 유치원
            ExcelUtils.getNullableCell(sheet, 1, ExcelUtils.getColumnIndex("C"))
                .setCellValue(
                    visitorsBySchoolSub.get("K") == null ? "0"
                        : visitorsBySchoolSub.get("K").toString());

            // 초등학교
            ExcelUtils.getNullableCell(sheet, 1, ExcelUtils.getColumnIndex("F"))
                .setCellValue(
                    visitorsBySchoolSub.get("E") == null ? "0"
                        : visitorsBySchoolSub.get("E").toString());

            // 중학교
            ExcelUtils.getNullableCell(sheet, 1, ExcelUtils.getColumnIndex("I"))
                .setCellValue(
                    visitorsBySchoolSub.get("M") == null ? "0"
                        : visitorsBySchoolSub.get("M").toString());

            // 고등학교
            ExcelUtils.getNullableCell(sheet, 1, ExcelUtils.getColumnIndex("L"))
                .setCellValue(
                    visitorsBySchoolSub.get("H") == null ? "0"
                        : visitorsBySchoolSub.get("H").toString());

            // 특수반
            ExcelUtils.getNullableCell(sheet, 1, ExcelUtils.getColumnIndex("O"))
                .setCellValue(
                    visitorsBySchoolSub.get("S") == null ? "0"
                        : visitorsBySchoolSub.get("S").toString());

            // 교직원
            ExcelUtils.getNullableCell(sheet, 1, ExcelUtils.getColumnIndex("R"))
                .setCellValue(
                    visitorsBySchoolSub.get("W") == null ? "0"
                        : visitorsBySchoolSub.get("W").toString());

            int row = 5;

            Map<String, SchoolSubStatRes> summaryMap = data.getSummary().getSchoolSubStats();

            // 합계 - 유치원
            SchoolSubStatRes sumRes = summaryMap.get("K");
            ExcelUtils.setCellData(sheet, row, "C",
                sumRes.getCount() != null ? sumRes.getCount().toString() : null, "0");
            ExcelUtils.setCellData(sheet, row, "D",
                sumRes.getCountPercent() != null ? sumRes.getCountPercent().toString() + "%" : null,
                "0");
            ExcelUtils.setCellData(sheet, row, "E",
                sumRes.getVisitPercent() != null ? sumRes.getVisitPercent().toString() + "%" : null,
                "0");

            // 합계 - 초등학교
            sumRes = summaryMap.get("E");
            ExcelUtils.setCellData(sheet, row, "F",
                sumRes.getCount() != null ? sumRes.getCount().toString() : null, "0");
            ExcelUtils.setCellData(sheet, row, "G",
                sumRes.getCountPercent() != null ? sumRes.getCountPercent().toString() + "%" : null,
                "0");
            ExcelUtils.setCellData(sheet, row, "H",
                sumRes.getVisitPercent() != null ? sumRes.getVisitPercent().toString() + "%" : null,
                "0");

            // 합계 - 중학교
            sumRes = summaryMap.get("M");
            ExcelUtils.setCellData(sheet, row, "I",
                sumRes.getCount() != null ? sumRes.getCount().toString() : null, "0");
            ExcelUtils.setCellData(sheet, row, "J",
                sumRes.getCountPercent() != null ? sumRes.getCountPercent().toString() + "%" : null,
                "0%");
            ExcelUtils.setCellData(sheet, row, "K",
                sumRes.getVisitPercent() != null ? sumRes.getVisitPercent().toString() + "%" : null,
                "0%");

            // 합계 - 고등학교
            sumRes = summaryMap.get("H");
            ExcelUtils.setCellData(sheet, row, "L",
                sumRes.getCount() != null ? sumRes.getCount().toString() : null, "0");
            ExcelUtils.setCellData(sheet, row, "M",
                sumRes.getCountPercent() != null ? sumRes.getCountPercent().toString() + "%" : null,
                "0%");
            ExcelUtils.setCellData(sheet, row, "N",
                sumRes.getVisitPercent() != null ? sumRes.getVisitPercent().toString() + "%" : null,
                "0%");

            // 합계 - 특수반
            sumRes = summaryMap.get("S");
            ExcelUtils.setCellData(sheet, row, "O",
                sumRes.getCount() != null ? sumRes.getCount().toString() : null, "0");
            ExcelUtils.setCellData(sheet, row, "P",
                sumRes.getCountPercent() != null ? sumRes.getCountPercent().toString() + "%" : null,
                "0%");
            ExcelUtils.setCellData(sheet, row, "Q",
                sumRes.getVisitPercent() != null ? sumRes.getVisitPercent().toString() + "%" : null,
                "0%");

            // 합계 - 교직원
            sumRes = summaryMap.get("W");
            ExcelUtils.setCellData(sheet, row, "R",
                sumRes.getCount() != null ? sumRes.getCount().toString() : null, "0");
            ExcelUtils.setCellData(sheet, row, "S",
                sumRes.getCountPercent() != null ? sumRes.getCountPercent().toString() + "%" : null,
                "0%");
            ExcelUtils.setCellData(sheet, row, "T",
                sumRes.getVisitPercent() != null ? sumRes.getVisitPercent().toString() + "%" : null,
                "0%");

            // 기본처치 -> 의약품/의약외품 순으로 정렬
            List<TreatmentStatDataRes> treatmentStats = data.getTreatmentStats();
            treatmentStats.sort(Comparator.comparingInt(ts -> {
                // BASIC(기본처치) -> DRUG(의약품) -> QUASI(의약외품) 순으로 올림차순 정렬
                switch (ts.getCategory()) {
                    case "BASIC":
                        return 0;
                    case "DRUG":
                        return 1;
                    case "QUASI":
                        return 2;
                    default:
                        return 3; // 기타 분류 뒤쪽으로
                }
            }));

            // 카테고리별 카운트 계산
            Map<String, Long> categoryCountMap = treatmentStats.stream()
                .collect(Collectors.groupingBy(TreatmentStatDataRes::getCategory,
                    Collectors.counting()));
            long basicCount = categoryCountMap.getOrDefault("BASIC", 0L);
            long drugCount = categoryCountMap.getOrDefault("DRUG", 0L);

            // row 기준은 1부터 (엑셀 row 6행 = index 6)
            int basicStartRow = 6;
            int basicEndRow = basicStartRow + (int) basicCount - 1;
            int drugStartRow = basicEndRow + 1;
            int drugEndRow = drugStartRow + (int) drugCount - 1;

            // A열 셀 병합: BASIC
            if (basicCount > 0) {
                ExcelUtils.mergeCell(sheet, basicStartRow, basicEndRow, "A", "A");
                ExcelUtils.setCellData(sheet, basicStartRow, "A", "기본처치", null);
            }
            // A열 셀 병합: DRUG + QUASI
            if (drugCount > 0) {
                ExcelUtils.mergeCell(sheet, drugStartRow, drugEndRow, "A", "A");
                ExcelUtils.setCellData(sheet, drugStartRow, "A", "의약품/의약외품", null);
            }

            row = 6;
            for (TreatmentStatDataRes rowData : treatmentStats) {

                // 처치명
                ExcelUtils.setCellData(sheet, row, "B", rowData.getName(), "");

                SchoolSubStatRes subStatRes = rowData.getSchoolSubStats().get("K");
                ExcelUtils.setCellData(sheet, row, "C", subStatRes == null ? null :
                    subStatRes.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "D",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");
                ExcelUtils.setCellData(sheet, row, "E",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");

                subStatRes = rowData.getSchoolSubStats().get("E");
                ExcelUtils.setCellData(sheet, row, "F",
                    subStatRes == null ? null : subStatRes.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "G",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");
                ExcelUtils.setCellData(sheet, row, "H",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");

                subStatRes = rowData.getSchoolSubStats().get("M");
                ExcelUtils.setCellData(sheet, row, "I",
                    subStatRes == null ? null : subStatRes.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "J",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");
                ExcelUtils.setCellData(sheet, row, "K",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");

                subStatRes = rowData.getSchoolSubStats().get("H");
                ExcelUtils.setCellData(sheet, row, "L",
                    subStatRes == null ? null : subStatRes.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "M",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");
                ExcelUtils.setCellData(sheet, row, "N",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");

                subStatRes = rowData.getSchoolSubStats().get("S");
                ExcelUtils.setCellData(sheet, row, "O",
                    subStatRes == null ? null : subStatRes.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "P",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");
                ExcelUtils.setCellData(sheet, row, "Q",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");

                subStatRes = rowData.getSchoolSubStats().get("W");
                ExcelUtils.setCellData(sheet, row, "R",
                    subStatRes == null ? null : subStatRes.getCount().toString(), "0");
                ExcelUtils.setCellData(sheet, row, "S",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");
                ExcelUtils.setCellData(sheet, row, "T",
                    subStatRes == null ? null : subStatRes.getCount().toString() + "%",
                    "0%");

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
