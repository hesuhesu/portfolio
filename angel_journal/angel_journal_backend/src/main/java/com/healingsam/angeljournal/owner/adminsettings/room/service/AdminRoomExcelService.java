package com.healingsam.angeljournal.owner.adminsettings.room.service;

import com.healingsam.angeljournal.common.utils.ExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.req.AdminRoomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomGenderDataRes;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomSymptomCategoryRes;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomTargetGroupRes;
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
 * 보건실 이용현황 엑셀 생성 및 다운로드 서비스
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AdminRoomExcelService {

    private final AdminRoomService adminRoomService;

    // HOSPITAL: 병원이송 컬럼 제거
    // private static final String HOSPITAL_CODE = "HOSPITAL";
    // private static final String HOSPITAL_NAME = "병원이송";

    /**
     * 보건실 이용현황 엑셀 다운로드
     *
     * @param request  검색 요청
     * @param response HttpServletResponse
     */
    public void downloadExcel(AdminRoomSearchReq request, HttpServletResponse response) {
        try {
            // 데이터 조회
            AdminRoomSearchWrapperRes data = adminRoomService.findRoomUsageStats(request);

            // 엑셀 생성
            XSSFWorkbook workbook = new XSSFWorkbook();
            Sheet sheet = workbook.createSheet("보건실이용현황");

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

            // 첫 번째 컬럼: 학년 또는 대상
            headerRow.createCell(colNum++).setCellValue("학년");
            headerRow.getCell(colNum - 1).setCellStyle(headerStyle);

            // 성별 컬럼 (useGender가 true일 때만 표시)
            if (request.getUseGender()) {
                headerRow.createCell(colNum++).setCellValue("성별");
                headerRow.getCell(colNum - 1).setCellStyle(headerStyle);
            }

            // 증상 카테고리 컬럼들
            for (AdminRoomSymptomCategoryRes symptom : data.getSymptomCategories()) {
                headerRow.createCell(colNum++).setCellValue(symptom.getCodeValue());
                headerRow.getCell(colNum - 1).setCellStyle(headerStyle);
            }

            // HOSPITAL: 병원이송 컬럼 헤더 제거
            // headerRow.createCell(colNum++).setCellValue(HOSPITAL_NAME);
            // headerRow.getCell(colNum - 1).setCellStyle(headerStyle);

            // 계 컬럼
            headerRow.createCell(colNum++).setCellValue("계");
            headerRow.getCell(colNum - 1).setCellStyle(headerStyle);

            // 데이터 행 생성
            for (AdminRoomTargetGroupRes targetGroup : data.getData()) {
                int targetGroupStartRow = rowNum;  // 셀 병합을 위한 시작 행 기록

                for (AdminRoomGenderDataRes genderData : targetGroup.getData()) {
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

                    // 증상 카테고리별 데이터
                    for (AdminRoomSymptomCategoryRes symptom : data.getSymptomCategories()) {
                        Integer count = getSymptomCount(genderData, symptom.getCode());
                        dataRow.createCell(colNum++).setCellValue(count != null ? count : 0);
                        dataRow.getCell(colNum - 1).setCellStyle(dataStyle);
                    }

                    // HOSPITAL: 병원이송 데이터 셀 제거
                    // Integer hospitalCount = genderData.getHOSPITAL() != null ? genderData.getHOSPITAL() : 0;
                    // dataRow.createCell(colNum++).setCellValue(hospitalCount);
                    // dataRow.getCell(colNum - 1).setCellStyle(dataStyle);

                    // 계
                    Integer total = genderData.getTotal() != null ? genderData.getTotal() : 0;
                    dataRow.createCell(colNum++).setCellValue(total);
                    dataRow.getCell(colNum - 1).setCellStyle(dataStyle);
                }

                // 학년 컬럼 셀 병합 (데이터가 여러 행일 때)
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
                for (AdminRoomGenderDataRes summaryData : data.getSummary()) {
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
                        String genderDisplay = AdminExcelUtils.getGenderDisplay(
                            summaryData.getGender());
                        totalRow.createCell(colNum++).setCellValue(genderDisplay);
                        totalRow.getCell(colNum - 1).setCellStyle(headerStyle);
                    }

                    // 증상 카테고리별 데이터
                    for (AdminRoomSymptomCategoryRes symptom : data.getSymptomCategories()) {
                        Integer count = getSymptomCount(summaryData, symptom.getCode());
                        totalRow.createCell(colNum++).setCellValue(count != null ? count : 0);
                        totalRow.getCell(colNum - 1).setCellStyle(headerStyle);
                    }

                    // HOSPITAL: 병원이송 합계 셀 제거
                    // Integer hospitalCount = summaryData.getHOSPITAL() != null ? summaryData.getHOSPITAL() : 0;
                    // totalRow.createCell(colNum++).setCellValue(hospitalCount);
                    // totalRow.getCell(colNum - 1).setCellStyle(headerStyle);

                    // 계
                    Integer total = summaryData.getTotal() != null ? summaryData.getTotal() : 0;
                    totalRow.createCell(colNum++).setCellValue(total);
                    totalRow.getCell(colNum - 1).setCellStyle(headerStyle);

                    summaryIndex++;
                }
            }

            // 열 너비 설정 && 가운데 정렬
            sheet.setColumnWidth(0, ExcelUtils.excelWidthToPoiWidth(60));
            // A열(학년 컬럼) 가운데 정렬 적용
            ExcelUtils.alignColumnCenter(sheet, 0);
            for (int i = 1; i <= ExcelUtils.getColumnIndex("S"); i++) {
                sheet.setColumnWidth(i, ExcelUtils.excelWidthToPoiWidth(13));
                ExcelUtils.alignColumnCenter(sheet, i);
            }

            // HttpServletResponse에 파일 전송
            String fileName = String.format("보건실_이용현황_%s_%s.xlsx",
                request.getStartDate(), request.getEndDate());
            AdminExcelUtils.setupExcelResponse(response, fileName);
            AdminExcelUtils.writeAndCloseWorkbook(workbook, response);

        } catch (IOException e) {
            log.error("엑셀 생성 중 오류 발생", e);
            throw new RuntimeException("엑셀 생성 실패", e);
        }
    }

    /**
     * 성별 데이터에서 증상 코드별 카운트 추출
     *
     * @param genderData 성별 데이터
     * @param code       증상 코드
     * @return 해당 증상의 카운트
     */
    private Integer getSymptomCount(AdminRoomGenderDataRes genderData, String code) {
        return switch (code) {
            case "A" -> genderData.getA();
            case "B" -> genderData.getB();
            case "C" -> genderData.getC();
            case "D" -> genderData.getD();
            case "E" -> genderData.getE();
            case "F" -> genderData.getF();
            case "G" -> genderData.getG();
            case "H" -> genderData.getH();
            case "I" -> genderData.getI();
            case "J" -> genderData.getJ();
            case "K" -> genderData.getK();
            case "L" -> genderData.getL();
            case "M" -> genderData.getM();
            case "N" -> genderData.getN();
            case "O" -> genderData.getO();
            case "P" -> genderData.getP();
            default -> 0;
        };
    }

}
