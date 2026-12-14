package com.healingsam.angeljournal.owner.adminsettings.medicine.service;

import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.req.AdminMedicineSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineGenderDataRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineTargetGroupRes;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;

import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

/**
 * 약품별 이용현황 엑셀 생성 및 다운로드 서비스
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AdminMedicineExcelService {

    private final AdminMedicineService adminMedicineService;

    /**
     * 약품별 이용현황 엑셀 다운로드
     *
     * @param request 검색 요청
     * @param response HttpServletResponse
     */
    public void downloadExcel(AdminMedicineSearchReq request, HttpServletResponse response) {
        try {
            // 데이터 조회
            AdminMedicineSearchWrapperRes data = adminMedicineService.findMedicineUsageStats(request);

            // 엑셀 생성
            XSSFWorkbook workbook = new XSSFWorkbook();
            Sheet sheet = workbook.createSheet("약품별이용현황");

            // 스타일 생성
            CellStyle headerStyle = AdminExcelUtils.createHeaderStyle(workbook);
            CellStyle dataStyle = AdminExcelUtils.createDataStyle(workbook);

            // 1행: 메타 정보
            int rowNum = 0;
            Row metaRow = sheet.createRow(rowNum++);
            metaRow.createCell(0).setCellValue(
                AdminExcelUtils.createMetaInfo(
                    data.getSchoolCount(),
                    data.getMaleStudentCount(),
                    data.getFemaleStudentCount(),
                    request.getStartDate(),
                    request.getEndDate())
            );

            // 2행: 빈 행
            sheet.createRow(rowNum++);

            // 3행: 헤더
            Row headerRow = sheet.createRow(rowNum++);
            int colNum = 0;

            // 첫 번째 컬럼: 대상(학년)
            headerRow.createCell(colNum++).setCellValue("대상");
            headerRow.getCell(colNum - 1).setCellStyle(headerStyle);

            // 성별 컬럼 (useGender가 true일 때만 표시)
            if (request.getUseGender()) {
                headerRow.createCell(colNum++).setCellValue("성별");
                headerRow.getCell(colNum - 1).setCellStyle(headerStyle);
            }

            // 학생수 컬럼
            headerRow.createCell(colNum++).setCellValue("학생수");
            headerRow.getCell(colNum - 1).setCellStyle(headerStyle);

            // 사용횟수 컬럼
            headerRow.createCell(colNum++).setCellValue("사용횟수");
            headerRow.getCell(colNum - 1).setCellStyle(headerStyle);

            // 데이터 행 생성
            for (AdminMedicineTargetGroupRes targetGroup : data.getData()) {
                int targetGroupStartRow = rowNum;  // 셀 병합을 위한 시작 행 기록

                for (AdminMedicineGenderDataRes genderData : targetGroup.getData()) {
                    Row dataRow = sheet.createRow(rowNum++);
                    colNum = 0;

                    // 대상명
                    dataRow.createCell(colNum++).setCellValue(targetGroup.getTargetType());
                    dataRow.getCell(colNum - 1).setCellStyle(dataStyle);

                    // 성별 (useGender가 true일 때만 표시)
                    if (request.getUseGender()) {
                        String genderDisplay = AdminExcelUtils.getGenderDisplay(genderData.getGender());
                        dataRow.createCell(colNum++).setCellValue(genderDisplay);
                        dataRow.getCell(colNum - 1).setCellStyle(dataStyle);
                    }

                    // 학생수
                    Integer studentCount = genderData.getStudentCount() != null ? genderData.getStudentCount() : 0;
                    dataRow.createCell(colNum++).setCellValue(studentCount);
                    dataRow.getCell(colNum - 1).setCellStyle(dataStyle);

                    // 사용횟수
                    Integer usageCount = genderData.getUsageCount() != null ? genderData.getUsageCount() : 0;
                    dataRow.createCell(colNum++).setCellValue(usageCount);
                    dataRow.getCell(colNum - 1).setCellStyle(dataStyle);
                }

                // 대상명 컬럼 셀 병합 (데이터가 여러 행일 때)
                if (targetGroup.getData().size() > 1) {
                    CellStyle mergedCellStyle = AdminExcelUtils.createMergedCellStyle(workbook);
                    AdminExcelUtils.mergeCellsIfNeeded(sheet, targetGroupStartRow, rowNum - 1, 0, 0,
                        targetGroup.getData().size() > 1, mergedCellStyle);
                }
            }

            // 합계 행
            Row totalRow = sheet.createRow(rowNum++);
            colNum = 0;

            // 합계 라벨
            totalRow.createCell(colNum++).setCellValue("합계");
            totalRow.getCell(colNum - 1).setCellStyle(headerStyle);

            // 성별별 합계를 출력
            {
                // 합계는 summary에 이미 있으므로, 각 성별별 합계를 출력
                int summaryIndex = 0;
                for (AdminMedicineGenderDataRes summaryData : data.getSummary()) {
                    if (summaryIndex > 0) {
                        // 두 번째, 세 번째 합계 행 시작
                        totalRow = sheet.createRow(rowNum++);
                        colNum = 0;

                        // 대상명은 공백
                        totalRow.createCell(colNum++).setCellValue("");
                        totalRow.getCell(colNum - 1).setCellStyle(headerStyle);
                    }

                    // 성별 (useGender가 true일 때만 표시)
                    if (request.getUseGender()) {
                        String genderDisplay = AdminExcelUtils.getGenderDisplay(summaryData.getGender());
                        totalRow.createCell(colNum++).setCellValue(genderDisplay);
                        totalRow.getCell(colNum - 1).setCellStyle(headerStyle);
                    }

                    // 학생수
                    Integer studentCount = summaryData.getStudentCount() != null ? summaryData.getStudentCount() : 0;
                    totalRow.createCell(colNum++).setCellValue(studentCount);
                    totalRow.getCell(colNum - 1).setCellStyle(headerStyle);

                    // 사용횟수
                    Integer usageCount = summaryData.getUsageCount() != null ? summaryData.getUsageCount() : 0;
                    totalRow.createCell(colNum++).setCellValue(usageCount);
                    totalRow.getCell(colNum - 1).setCellStyle(headerStyle);

                    summaryIndex++;
                }
            }

            // 열 너비 설정 && 가운데 정렬
            sheet.setColumnWidth(0, ExcelUtils.excelWidthToPoiWidth(60));
            // A열(대상 컬럼) 가운데 정렬 적용
            ExcelUtils.alignColumnCenter(sheet, 0);
            for (int i = 1; i <= ExcelUtils.getColumnIndex("S"); i++) {
                sheet.setColumnWidth(i, ExcelUtils.excelWidthToPoiWidth(13));
                ExcelUtils.alignColumnCenter(sheet, i);
            }

            // HttpServletResponse에 파일 전송
            String fileName = String.format("약품별_이용현황_%s_%s.xlsx",
                request.getStartDate(), request.getEndDate());
            AdminExcelUtils.setupExcelResponse(response, fileName);
            AdminExcelUtils.writeAndCloseWorkbook(workbook, response);

        } catch (IOException e) {
            log.error("엑셀 생성 중 오류 발생", e);
            throw new RuntimeException("엑셀 생성 실패", e);
        }
    }

}
