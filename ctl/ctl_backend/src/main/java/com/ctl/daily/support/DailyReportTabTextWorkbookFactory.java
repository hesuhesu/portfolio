package com.ctl.daily.support;

import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

/**
 * Lam Daily Shipping Report처럼 확장자만 .xls이고 실제 내용은 탭 구분 텍스트인 파일을
 * 기존 Sheet 파서가 읽을 수 있도록 in-memory Workbook으로 변환한다.
 */
@Slf4j
public final class DailyReportTabTextWorkbookFactory {

    private static final char TAB = '\t';

    private DailyReportTabTextWorkbookFactory() {
    }

    /**
     * 탭 구분 텍스트 + Delivery No 헤더이면 Workbook을 만들고, 아니면 null.
     */
    public static Workbook tryCreate(byte[] content) {
        if (content == null || content.length == 0) {
            return null;
        }

        String text = decodeText(content);
        List<String> lines = splitLines(text);
        if (lines.isEmpty()) {
            return null;
        }

        String headerLine = lines.getFirst();
        if (!isDailyReportHeaderLine(headerLine)) {
            return null;
        }

        XSSFWorkbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Daily Report");

        for (int rowIndex = 0; rowIndex < lines.size(); rowIndex++) {
            String[] cells = splitTabAware(lines.get(rowIndex));
            Row row = sheet.createRow(rowIndex);
            for (int col = 0; col < cells.length; col++) {
                row.createCell(col).setCellValue(cells[col]);
            }
        }

        log.info(
                "데일리 리포트 탭 텍스트 → Workbook 변환 완료 - lines={}, columns={}",
                lines.size(),
                splitTabAware(headerLine).length
        );
        return workbook;
    }

    private static boolean isDailyReportHeaderLine(String headerLine) {
        if (headerLine == null || headerLine.indexOf(TAB) < 0) {
            return false;
        }
        // 레이아웃 필수 헤더가 탭 컬럼에 포함되는지 확인
        String[] headers = splitTabAware(headerLine);
        boolean hasDeliveryNo = false;
        boolean hasLineNo = false;
        for (String header : headers) {
            String normalized = header == null ? "" : header.trim();
            if (DailyReportExcelLayout.DELIVERY_NO_HEADER.equals(normalized)) {
                hasDeliveryNo = true;
            }
            if (DailyReportExcelLayout.LINE_NO_HEADER.equals(normalized)) {
                hasLineNo = true;
            }
        }
        return hasDeliveryNo && hasLineNo;
    }

    private static String decodeText(byte[] content) {
        if (content.length >= 3
                && (content[0] & 0xFF) == 0xEF
                && (content[1] & 0xFF) == 0xBB
                && (content[2] & 0xFF) == 0xBF) {
            return new String(content, 3, content.length - 3, StandardCharsets.UTF_8);
        }
        if (content.length >= 2
                && (content[0] & 0xFF) == 0xFF
                && (content[1] & 0xFF) == 0xFE) {
            return new String(content, 2, content.length - 2, Charset.forName("UTF-16LE"));
        }
        if (content.length >= 2
                && (content[0] & 0xFF) == 0xFE
                && (content[1] & 0xFF) == 0xFF) {
            return new String(content, 2, content.length - 2, Charset.forName("UTF-16BE"));
        }
        return new String(content, StandardCharsets.UTF_8);
    }

    private static List<String> splitLines(String text) {
        String normalized = text.replace("\r\n", "\n").replace('\r', '\n');
        String[] raw = normalized.split("\n", -1);
        List<String> lines = new ArrayList<>(raw.length);
        for (String line : raw) {
            if (line != null && !line.isEmpty()) {
                lines.add(line);
            }
        }
        return lines;
    }

    private static String[] splitTabAware(String line) {
        return line.split("\t", -1);
    }
}
