package com.ctl.common.excel;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.exception.enums.ExceptionEnum;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.CellStyle;
import org.apache.poi.ss.usermodel.Font;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Component;

@Component
public class ExcelExporter {

    public <T> byte[] export(ExcelExportRequest<T> request) {
        try (Workbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet(request.getSheetName());
            List<ExcelColumn<T>> columns = request.getColumns();

            writeHeaderRow(sheet, workbook, columns);
            writeDataRows(sheet, columns, request.getRows());
            autoSizeColumns(sheet, columns.size());

            workbook.write(outputStream);
            return outputStream.toByteArray();
        } catch (IOException e) {
            throw new CommonExceptions(ExceptionEnum.FILE_READ_ERROR);
        }
    }

    private <T> void writeHeaderRow(Sheet sheet, Workbook workbook, List<ExcelColumn<T>> columns) {
        Row headerRow = sheet.createRow(0);
        CellStyle headerStyle = createHeaderStyle(workbook);

        for (int i = 0; i < columns.size(); i++) {
            Cell cell = headerRow.createCell(i);
            cell.setCellValue(columns.get(i).getHeader());
            cell.setCellStyle(headerStyle);
        }
    }

    private <T> void writeDataRows(Sheet sheet, List<ExcelColumn<T>> columns, List<T> rows) {
        int rowIndex = 1;
        for (T rowData : rows) {
            Row row = sheet.createRow(rowIndex++);
            for (int i = 0; i < columns.size(); i++) {
                row.createCell(i).setCellValue(columns.get(i).extract(rowData));
            }
        }
    }

    private void autoSizeColumns(Sheet sheet, int columnCount) {
        for (int i = 0; i < columnCount; i++) {
            sheet.autoSizeColumn(i);
        }
    }

    private CellStyle createHeaderStyle(Workbook workbook) {
        CellStyle style = workbook.createCellStyle();
        Font font = workbook.createFont();
        font.setBold(true);
        style.setFont(font);
        return style;
    }
}
