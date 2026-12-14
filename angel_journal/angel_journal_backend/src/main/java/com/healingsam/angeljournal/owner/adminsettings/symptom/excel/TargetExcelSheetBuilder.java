package com.healingsam.angeljournal.owner.adminsettings.symptom.excel;

import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTargetDataRes;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;

/**
 * 학교급별 증상 통계 엑셀 시트 빌더
 */
public class TargetExcelSheetBuilder extends SymptomExcelSheetBuilder<AdminSymptomTargetDataRes> {

    private static final int SYMPTOM_COLUMNS = 2; // 횟수, 증상별비율
    private static final int BASE_COLUMNS = 3; // 학교급, 성별, 횟수합계
    private static final int TOTAL_COLUMNS = BASE_COLUMNS + (15 * SYMPTOM_COLUMNS); // 33

    @Override
    protected String getGroupColumnName() {
        return "학교급(방문자수)";
    }

    @Override
    protected int getSymptomsColumnsCount() {
        return SYMPTOM_COLUMNS;
    }

    @Override
    protected int getColumnCount() {
        return TOTAL_COLUMNS;
    }

    @Override
    protected int createSymptomSubColumns(Row header2Row, CellStyle headerStyle, int startColIdx) {
        int colIdx = startColIdx;

        // 횟수
        header2Row.createCell(colIdx++).setCellValue("횟수");
        header2Row.getCell(colIdx - 1).setCellStyle(headerStyle);

        // 증상별비율
        header2Row.createCell(colIdx++).setCellValue("증상별비율");
        header2Row.getCell(colIdx - 1).setCellStyle(headerStyle);

        return colIdx;
    }

    @Override
    protected int writeSymptomData(Row row, AdminSymptomTargetDataRes data, int startColIdx) {
        int colIdx = startColIdx;

        for (var symptom : data.getSymptoms()) {
            row.createCell(colIdx++).setCellValue(symptom.getCount());
            row.createCell(colIdx++).setCellValue(symptom.getRatio());
        }

        return colIdx;
    }

    @Override
    protected String getGroupKey(AdminSymptomTargetDataRes data) {
        return data.getTargetType();
    }

    @Override
    protected int getVisitorCount(AdminSymptomTargetDataRes data) {
        return data.getVisitorCount();
    }

    @Override
    protected String getGender(AdminSymptomTargetDataRes data) {
        return data.getGender();
    }

    @Override
    protected int getTotalCount(AdminSymptomTargetDataRes data) {
        return data.getTotalCount();
    }
}
