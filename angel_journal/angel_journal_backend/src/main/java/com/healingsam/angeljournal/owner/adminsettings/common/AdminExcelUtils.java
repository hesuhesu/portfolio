package com.healingsam.angeljournal.owner.adminsettings.common;

import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.HorizontalAlignment;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.VerticalAlignment;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.streaming.SXSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;

/**
 * 관리자 통계 엑셀 생성 공통 유틸리티
 * AdminMedicineExcelService, AdminRoomExcelService 등에서 공통으로 사용
 */
@Slf4j
public final class AdminExcelUtils {

    private AdminExcelUtils() {
        throw new UnsupportedOperationException("Utility class");
    }

    /**
     * 헤더 스타일 생성 (굵게, 중앙정렬)
     *
     * @param workbook XSSFWorkbook
     * @return 헤더 스타일
     */
    public static CellStyle createHeaderStyle(XSSFWorkbook workbook) {
        CellStyle style = workbook.createCellStyle();
        Font font = workbook.createFont();
        font.setBold(true);
        style.setFont(font);
        style.setAlignment(HorizontalAlignment.CENTER);
        return style;
    }

    /**
     * 데이터 스타일 생성 (우측정렬)
     *
     * @param workbook XSSFWorkbook
     * @return 데이터 스타일
     */
    public static CellStyle createDataStyle(XSSFWorkbook workbook) {
        CellStyle style = workbook.createCellStyle();
        style.setAlignment(HorizontalAlignment.RIGHT);
        return style;
    }

    /**
     * 병합된 셀 스타일 생성 (좌우/위아래 가운데정렬)
     *
     * @param workbook XSSFWorkbook
     * @return 병합 셀 스타일
     */
    public static CellStyle createMergedCellStyle(XSSFWorkbook workbook) {
        CellStyle style = workbook.createCellStyle();
        style.setAlignment(HorizontalAlignment.CENTER);        // 좌우 가운데정렬
        style.setVerticalAlignment(VerticalAlignment.CENTER);  // 위아래 가운데정렬
        return style;
    }

    /**
     * 메타 정보 문자열 생성
     *
     * @param schoolCount 학교 수
     * @param maleStudentCount 남학생 수
     * @param femaleStudentCount 여학생 수
     * @param startMonth 시작 월
     * @param endMonth 종료 월
     * @return 메타 정보 문자열
     */
    public static String createMetaInfo(int schoolCount, int maleStudentCount, int femaleStudentCount,
                                        String startMonth, String endMonth) {
        return String.format("학교수[%d] (학생수 남: %d / 여: %d) * %s~%s",
            schoolCount, maleStudentCount, femaleStudentCount, startMonth, endMonth);
    }

    /**
     * 성별 코드를 한글 표시로 변환
     *
     * @param gender 성별 코드 (M: 남, F: 여, 기타: 계)
     * @return 성별 표시 (남/여/계)
     */
    public static String getGenderDisplay(String gender) {
        if (AdminStatisticsConstants.GENDER_MALE.equals(gender)) {
            return "남";
        } else if (AdminStatisticsConstants.GENDER_FEMALE.equals(gender)) {
            return "여";
        } else {
            return "계";
        }
    }

    /**
     * HttpServletResponse에 엑셀 파일 응답 헤더 설정
     *
     * @param response HttpServletResponse
     * @param fileName 파일명
     */
    public static void setupExcelResponse(HttpServletResponse response, String fileName) {
        response.setContentType("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename=\"" + fileName + "\"");
    }

    /**
     * 워크북을 HttpServletResponse에 전송하고 정리
     *
     * @param workbook XSSFWorkbook
     * @param response HttpServletResponse
     * @throws IOException IO 예외
     */
    public static void writeAndCloseWorkbook(XSSFWorkbook workbook, HttpServletResponse response)
            throws IOException {
        try {
            workbook.write(response.getOutputStream());
        } finally {
            workbook.close();
        }
    }

    /**
     * 열 너비 자동 조정
     *
     * @param sheet Sheet
     * @param columnCount 컬럼 수
     */
    public static void autoSizeColumns(Sheet sheet, int columnCount) {
        for (int i = 0; i < columnCount; i++) {
            sheet.autoSizeColumn(i);
        }
    }

    /**
     * 조건에 따라 셀 병합 수행
     *
     * @param sheet Sheet
     * @param startRow 시작 행
     * @param endRow 끝 행
     * @param startCol 시작 열
     * @param endCol 끝 열
     * @param condition 병합 조건
     * @param mergedCellStyle 병합 셀 스타일 (적용할 스타일)
     */
    public static void mergeCellsIfNeeded(Sheet sheet, int startRow, int endRow, int startCol, int endCol,
                                          boolean condition, CellStyle mergedCellStyle) {
        if (condition) {
            sheet.addMergedRegion(new CellRangeAddress(startRow, endRow, startCol, endCol));
            // 병합된 셀에 스타일 적용
            if (mergedCellStyle != null && sheet.getRow(startRow) != null) {
                sheet.getRow(startRow).getCell(startCol).setCellStyle(mergedCellStyle);
            }
        }
    }

    /**
     * 엑셀 UI에 보이는 열 너비 값(예: 12.71)을
     * POI setColumnWidth에 바로 쓸 수 있는 값으로 변환
     */
    public static int excelWidthToPoiWidth(double excelWidth) {
        return (int) Math.round(excelWidth * 256);
    }
}
