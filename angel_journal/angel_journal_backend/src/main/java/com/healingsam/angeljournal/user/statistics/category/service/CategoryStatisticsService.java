package com.healingsam.angeljournal.user.statistics.category.service;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.comparator.GradeClassComparator;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.common.utils.SchoolUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.commcode.mapper.CommcodeMapper;
import com.healingsam.angeljournal.user.domain.School;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.member.school.mapper.MemberSchoolMapper;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliationRes;
import com.healingsam.angeljournal.user.school.mapper.SchoolMapper;
import com.healingsam.angeljournal.user.statistics.all.dto.row.SymptomCategoryRow;
import com.healingsam.angeljournal.user.statistics.category.dto.req.CategoryStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.category.dto.res.CategoryRowRes;
import com.healingsam.angeljournal.user.statistics.category.dto.res.CategoryStatisticsWrapperRes;
import com.healingsam.angeljournal.user.statistics.category.dto.row.CategoryStatisticsRow;
import com.healingsam.angeljournal.user.statistics.category.mapper.CategoryStatisticsMapper;
import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import com.healingsam.angeljournal.user.statistics.common.enums.TransferType;
import com.healingsam.angeljournal.user.statistics.hospital.dto.req.HospitalTransferStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferRowRes;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferStatisticsWrapperRes;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

/**
 * 증상 계통별 통계 Service
 */
@Service
@RequiredArgsConstructor
public class CategoryStatisticsService {

    private final CategoryStatisticsMapper mapper;
    private final AuthUtils authUtils;
    private final MemberSchoolMapper memberSchoolMapper;
    private final FileUtils fileUtils;
    private final SchoolMapper schoolMapper;
    private final CommcodeMapper commcodeMapper;

    /**
     * 증상 계통별 통계 조회
     */
    public CategoryStatisticsWrapperRes findStatistics(
        JwtAuthenticationFilter.AuthenticationObject ao,
        CategoryStatisticsSearchReq req) {

        if (req.getSymptomCategoryCode() != null && !req.getSymptomCategoryCode().isEmpty()) {
            // 증상계통 코드 체크
            commcodeMapper.selectByCategoryAndCode("SC", req.getSymptomCategoryCode())
                .orElseThrow(() -> new CommonException(ExceptionCode.SYMPTOM_CATEGORY_NOT_FOUND));

            if (req.getSymptomList().isEmpty()) {
                throw new CommonException("병명을 선택해주세요.", HttpStatus.BAD_REQUEST);
            }
        }

        // 회계연도
        List<String> years = DateUtils.getFiscalYearStringsBetween(
            req.getStartDate(), req.getEndDate());

        // 학년-반 목록
//        List<String> classroomList = new ArrayList<>();
//        for (String y : years) {
//            classroomList.addAll(schoolMapper.selectStudentAffiliations(
//                    req.getSchoolOid(), req.getSchoolSub(), null, y).stream()
//                .map(SchoolAffiliationRes::getClassroom).toList());
//            classroomList.addAll(schoolMapper.selectExternalStudentAffiliations(
//                    req.getSchoolOid(), req.getSchoolSub(), null, y).stream()
//                .map(SchoolAffiliationRes::getClassroom).toList());
//        }
//
//        if (classroomList.isEmpty()) {
//            throw new CommonException("데이터가 없습니다.", HttpStatus.NOT_FOUND);
//        }
//
//        classroomList = classroomList.stream().distinct().sorted(new GradeClassComparator())
//            .collect(Collectors.toList());

        // 원천 데이터 조회 (필터 적용)
        List<CategoryStatisticsRow> stats = mapper.selectStatistics(req);

        int maleSum = 0;
        int femaleSum = 0;
        int toalSum = 0;

        int summaryMaleSum = 0;
        int summaryFemaleSum = 0;
        int summaryTotalSum = 0;

        String grade =
            stats.isEmpty() ? null : stats.getFirst().getRowKey().split("-").length < 2 ? ""
                : stats.getFirst().getRowKey().split("-")[0];

        List<CategoryStatisticsRow> rows = new ArrayList<>();
        for (int i = 0; i < stats.size(); i++) {
            String cr = stats.get(i).getRowKey();

            if (!cr.split("-")[0].equals(grade) && i != 0) {
                // 학년 합계 데이터 삽입
                rows.add(
                    CategoryStatisticsRow.builder().male(maleSum).female(femaleSum).total(toalSum)
                        .rowKey(grade + "-subtotal")
                        .rowLabel(grade + "학년 합계")
                        .build());
                maleSum = 0;
                femaleSum = 0;
                toalSum = 0;
            }

            grade = cr.split("-")[0];

            CategoryStatisticsRow insertRow = CategoryStatisticsRow.builder()
                .rowKey(cr)
                .rowLabel(cr).build();

            List<CategoryStatisticsRow> foundStatFilter = stats.stream()
                .filter(e -> {
                    if (e.getRowKey() == null || e.getRowKey().isEmpty()) {
                        return false;
                    }
                    return e.getRowKey().equals(cr);
                })
                .toList();

            if (foundStatFilter.isEmpty()) {
                insertRow.setMale(0);
                insertRow.setFemale(0);
                insertRow.setTotal(0);
            } else {
                CategoryStatisticsRow foundStat = foundStatFilter.getFirst();
                insertRow.setMale(foundStat.getMale());
                insertRow.setFemale(foundStat.getFemale());
                insertRow.setTotal(foundStat.getTotal());
                maleSum += foundStat.getMale();
                femaleSum += foundStat.getFemale();
                toalSum += foundStat.getTotal();
                summaryMaleSum += foundStat.getMale();
                summaryFemaleSum += foundStat.getFemale();
                summaryTotalSum += foundStat.getTotal();
            }

            rows.add(insertRow);

            // 마지막이면, 행 합계 추가
            if (i == stats.size() - 1) {
                rows.add(
                    CategoryStatisticsRow.builder().male(maleSum).female(femaleSum).total(toalSum)
                        .rowKey(grade + "-subtotal")
                        .rowLabel(grade + "학년 합계")
                        .male(maleSum)
                        .female(femaleSum)
                        .total(toalSum)
                        .build());
            }
        }

        return CategoryStatisticsWrapperRes.builder().rows(rows)
            .rowSummary(CategoryRowRes.builder().total(summaryTotalSum).male(summaryMaleSum)
                .female(summaryFemaleSum).build()).genderRange(req.getGenderRange()).build();
    }


    // 엑셀 다운로드
    public byte[] downloadExcel(CategoryStatisticsSearchReq request) {

        AuthenticationObject ao = (AuthenticationObject) SecurityContextHolder.getContext()
            .getAuthentication().getPrincipal();

        try {
            String fileName = "질환별_집계.xlsx";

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

            if (request.getStartDate() != null && request.getEndDate() != null
                && !request.getStartDate().isEmpty() && !request.getEndDate().isEmpty()) {
                period += DateUtils.yyyyMMddToDash(request.getStartDate()) + " ~ "
                    + DateUtils.yyyyMMddToDash(request.getEndDate());
            } else {
                period += "없음";
            }

            sheet.getRow(3).getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(period);

            CategoryStatisticsWrapperRes data = findStatistics(
                ao, request);

            int row = 5;
            for (int i = 1; i <= data.getRows().size(); i++) {

                CategoryStatisticsRow rowData = data.getRows().get(i - 1);

                Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

                // 학년/반
                sheetRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getRowLabel());

                // 이용횟수(남)
                sheetRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getMale());

                // 이용횟수(여)
                sheetRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getFemale());

                // 합계
                sheetRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                    .setCellValue(rowData.getTotal());

                row++;
            }

            // 합계
            CategoryRowRes summary = data.getRowSummary();

            Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

            // 학년/반
            sheetRow.getCell(0, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(summary.getRowLabel());

            // 이용횟수(남)
            sheetRow.getCell(1, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(summary.getMale());

            // 이용횟수(여)
            sheetRow.getCell(2, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(summary.getFemale());

            // 합계
            sheetRow.getCell(3, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK)
                .setCellValue(summary.getTotal());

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
