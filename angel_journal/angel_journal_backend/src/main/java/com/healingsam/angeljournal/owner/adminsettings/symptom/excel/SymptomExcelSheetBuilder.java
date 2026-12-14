package com.healingsam.angeljournal.owner.adminsettings.symptom.excel;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminExcelUtils;
import com.healingsam.angeljournal.owner.adminsettings.common.AdminStatisticsConstants;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

/**
 * 증상 통계 엑셀 시트 생성 추상 클래스
 * Template Method 패턴을 사용하여 Target/Region 시트 생성 로직 통합
 *
 * @param <T> 데이터 타입 (AdminSymptomTargetDataRes 또는 AdminSymptomRegionDataRes)
 */
public abstract class SymptomExcelSheetBuilder<T> {

    /**
     * 엑셀 시트 생성 (Template Method)
     *
     * @param workbook 워크북
     * @param sheetName 시트 이름
     * @param dataList 데이터 리스트
     * @param summary 합계 데이터
     */
    public final void createSheet(XSSFWorkbook workbook, String sheetName, java.util.List<T> dataList, T summary) {
        Sheet sheet = workbook.createSheet(sheetName);

        // 스타일 생성
        CellStyle headerStyle = AdminExcelUtils.createHeaderStyle(workbook);
        CellStyle dataStyle = AdminExcelUtils.createDataStyle(workbook);

        // 헤더 생성
        createHeaders(sheet, headerStyle);

        // 데이터 행 생성
        int rowNum = 2; // 헤더 다음 행부터

        // 합계 행 먼저 출력
        if (summary != null) {
            Row summaryRow = sheet.createRow(rowNum++);
            writeDataRow(summaryRow, summary);
        }

        // 나머지 데이터 출력
        for (T data : dataList) {
            Row dataRow = sheet.createRow(rowNum++);
            writeDataRow(dataRow, data);
        }

        // 컬럼 너비 자동 조정
        int columnCount = getColumnCount();
        for (int i = 0; i < columnCount; i++) {
            sheet.autoSizeColumn(i);
        }
    }

    /**
     * 헤더 생성 (1-2행)
     * 하위 클래스에서 구현
     */
    protected void createHeaders(Sheet sheet, CellStyle headerStyle) {
        Row header1Row = sheet.createRow(0);
        Row header2Row = sheet.createRow(1);

        int colIdx = 0;

        // 1-2행 병합 컬럼: 그룹명 (학교급 or 지역)
        Cell cell = header1Row.createCell(colIdx);
        cell.setCellValue(getGroupColumnName());
        cell.setCellStyle(headerStyle);
        sheet.addMergedRegion(new CellRangeAddress(0, 1, colIdx, colIdx));
        colIdx++;

        // 1-2행 병합 컬럼: 성별
        cell = header1Row.createCell(colIdx);
        cell.setCellValue("성별");
        cell.setCellStyle(headerStyle);
        sheet.addMergedRegion(new CellRangeAddress(0, 1, colIdx, colIdx));
        colIdx++;

        // 1-2행 병합 컬럼: 횟수합계
        cell = header1Row.createCell(colIdx);
        cell.setCellValue("횟수합계");
        cell.setCellStyle(headerStyle);
        sheet.addMergedRegion(new CellRangeAddress(0, 1, colIdx, colIdx));
        colIdx++;

        // 15개 증상 컬럼 생성
        colIdx = createSymptomColumns(header1Row, header2Row, headerStyle, colIdx);
    }

    /**
     * 증상 컬럼 생성 (15개)
     */
    private int createSymptomColumns(Row header1Row, Row header2Row, CellStyle headerStyle, int startColIdx) {
        int colIdx = startColIdx;
        int symptomsPerColumn = getSymptomsColumnsCount();

        for (String symptomCode : Constant.SC_CODE_ORDER) {
            String symptomName = Constant.SC_USED.get(symptomCode);

            // 1행: 증상명 (좌우 병합)
            Cell cell = header1Row.createCell(colIdx);
            cell.setCellValue(symptomName);
            cell.setCellStyle(headerStyle);
            sheet.addMergedRegion(new CellRangeAddress(0, 0, colIdx, colIdx + symptomsPerColumn - 1));

            // 2행: 하위 컬럼명들
            colIdx = createSymptomSubColumns(header2Row, headerStyle, colIdx);
        }

        return colIdx;
    }

    /**
     * 데이터 행 작성
     */
    protected void writeDataRow(Row row, T data) {
        int colIdx = 0;

        // 그룹명(방문자수)
        row.createCell(colIdx++).setCellValue(
                String.format("%s(%d명)", getGroupKey(data), getVisitorCount(data))
        );

        // 성별
        row.createCell(colIdx++).setCellValue(
                AdminExcelUtils.getGenderDisplay(getGender(data))
        );

        // 횟수합계
        row.createCell(colIdx++).setCellValue(getTotalCount(data));

        // 15개 증상 데이터
        colIdx = writeSymptomData(row, data, colIdx);
    }

    // === 하위 클래스에서 구현해야 할 추상 메서드 ===

    /**
     * 그룹 컬럼명 반환 (예: "학교급(방문자수)", "지역")
     */
    protected abstract String getGroupColumnName();

    /**
     * 증상당 컬럼 수 반환 (Target: 2, Region: 3)
     */
    protected abstract int getSymptomsColumnsCount();

    /**
     * 전체 컬럼 수 반환
     */
    protected abstract int getColumnCount();

    /**
     * 증상 하위 컬럼 생성 (2행의 "횟수", "증상별비율", "지역별비율" 등)
     *
     * @return 다음 컬럼 인덱스
     */
    protected abstract int createSymptomSubColumns(Row header2Row, CellStyle headerStyle, int startColIdx);

    /**
     * 증상 데이터 작성
     *
     * @return 다음 컬럼 인덱스
     */
    protected abstract int writeSymptomData(Row row, T data, int startColIdx);

    /**
     * 데이터에서 그룹 키 추출 (학교급명 or 지역명)
     */
    protected abstract String getGroupKey(T data);

    /**
     * 데이터에서 방문자 수 추출
     */
    protected abstract int getVisitorCount(T data);

    /**
     * 데이터에서 성별 추출
     */
    protected abstract String getGender(T data);

    /**
     * 데이터에서 총 횟수 추출
     */
    protected abstract int getTotalCount(T data);

    /**
     * Sheet 객체 접근을 위한 필드
     */
    private Sheet sheet;

    protected void setSheet(Sheet sheet) {
        this.sheet = sheet;
    }

    protected Sheet getSheet() {
        return this.sheet;
    }
}
