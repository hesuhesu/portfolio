package com.straumann.common.file.excel;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.ClassPathResource;
import org.springframework.util.StreamUtils;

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

            int startRowIdx = preparer == null ? 0 : preparer.prepare(sheet, workbook);

            int rowIdx = startRowIdx;

            // headers가 있을 때만 기본 헤더 생성
            if (headers != null && headers.length > 0) {
                Row headerRow = sheet.createRow(rowIdx);

                for (int col = 0; col < headers.length; col++) {
                    headerRow.createCell(col).setCellValue(headers[col]);
                }

                rowIdx++;
            }

            // 데이터
            for (T data : rows) {
                Row row = sheet.createRow(rowIdx++);
                rowWriter.write(row, data, workbook);
            }

            // 자동 너비도 headers가 있을 때만
            if (headers != null && headers.length > 0) {
                for (int col = 0; col < headers.length; col++) {
                    sheet.autoSizeColumn(col);
                }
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

    public static void insertPngImage(
            Workbook workbook,
            Sheet sheet,
            byte[] imageBytes,
            int col1,
            int row1,
            int col2,
            int row2
    ) {
        int pictureIdx = workbook.addPicture(imageBytes, Workbook.PICTURE_TYPE_PNG);

        CreationHelper helper = workbook.getCreationHelper();
        Drawing<?> drawing = sheet.createDrawingPatriarch();

        ClientAnchor anchor = helper.createClientAnchor();
        anchor.setCol1(col1);
        anchor.setRow1(row1);
        anchor.setCol2(col2);
        anchor.setRow2(row2);

        drawing.createPicture(anchor, pictureIdx);
    }
}
