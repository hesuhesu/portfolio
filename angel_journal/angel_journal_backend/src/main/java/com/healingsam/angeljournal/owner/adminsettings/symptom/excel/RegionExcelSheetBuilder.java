package com.healingsam.angeljournal.owner.adminsettings.symptom.excel;

import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomRegionDataRes;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Row;

/**
 * 지역별 증상 통계 엑셀 시트 빌더
 */
public class RegionExcelSheetBuilder extends SymptomExcelSheetBuilder<AdminSymptomRegionDataRes> {

    private static final int SYMPTOM_COLUMNS = 3; // 횟수, 증상별비율, 지역별비율
    private static final int BASE_COLUMNS = 3; // 지역, 성별, 횟수합계
    private static final int TOTAL_COLUMNS = BASE_COLUMNS + (15 * SYMPTOM_COLUMNS); // 48

    @Override
    protected String getGroupColumnName() {
        return "지역";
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

        // 지역별비율
        header2Row.createCell(colIdx++).setCellValue("지역별비율");
        header2Row.getCell(colIdx - 1).setCellStyle(headerStyle);

        return colIdx;
    }

    @Override
    protected int writeSymptomData(Row row, AdminSymptomRegionDataRes data, int startColIdx) {
        int colIdx = startColIdx;

        for (var symptom : data.getSymptoms()) {
            row.createCell(colIdx++).setCellValue(symptom.getCount());
            row.createCell(colIdx++).setCellValue(symptom.getRatio());
            row.createCell(colIdx++).setCellValue(symptom.getRegionRatio());
        }

        return colIdx;
    }

    @Override
    protected String getGroupKey(AdminSymptomRegionDataRes data) {
        return data.getRegion();
    }

    @Override
    protected int getVisitorCount(AdminSymptomRegionDataRes data) {
        return data.getVisitorCount();
    }

    @Override
    protected String getGender(AdminSymptomRegionDataRes data) {
        return data.getGender();
    }

    @Override
    protected int getTotalCount(AdminSymptomRegionDataRes data) {
        return data.getTotalCount();
    }
}
