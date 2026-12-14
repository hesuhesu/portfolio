package com.material.common.util;

import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.text.DecimalFormat;
import java.util.List;

public final class ExcelWriter {
    private ExcelWriter() {}

    /**
     * 시트에 헤더 이전(통계) 내용을 쓰고, 헤더를 쓸 행 번호 반환
     * 맨 위 행에 헤더가 아니라 요약정보 같은 게 들어갈 때 사용하면 됨
     */
    @FunctionalInterface
    public interface SheetPreparer {
        int prepare(Sheet sheet, Workbook workbook);
    }

    @FunctionalInterface
    public interface RowWriter<T> {
        void write(Row row, T data, Workbook workbook);
    }

    public static <T> byte[] toXlsx(
            String sheetName,
            String[] headers,
            List<T> rows,
            SheetPreparer preparer,
            RowWriter<T> rowWriter
    ) {
        try (Workbook workbook = new XSSFWorkbook();
             ByteArrayOutputStream out = new ByteArrayOutputStream()) {

            Sheet sheet = workbook.createSheet(sheetName);

            int headerRowIdx = preparer == null ? 0 : preparer.prepare(sheet, workbook);

            // 1) 헤더
            Row headerRow = sheet.createRow(headerRowIdx);
            for (int col = 0; col < headers.length; col++) {
                headerRow.createCell(col).setCellValue(headers[col]);
            }

            // 2) 데이터 (헤더 다음 행부터)
            int rowIdx = headerRowIdx + 1;
            for (T data : rows) {
                Row row = sheet.createRow(rowIdx++);
                rowWriter.write(row, data, workbook);
            }

            // 3) 자동 너비
            for (int col = 0; col < headers.length; col++) {
                sheet.autoSizeColumn(col);
            }

            workbook.write(out);
            return out.toByteArray();

        } catch (IOException e) {
            throw new RuntimeException("엑셀 생성 실패", e);
        }
    }

    public static String s(Object v) {
        return v == null ? "" : String.valueOf(v);
    }

    public static String formatNumber(Number n) {
        if (n == null) return "";
        DecimalFormat df = new DecimalFormat("#,###");
        return df.format(n);
    }

}
