package com.material.common.util;

import org.apache.poi.openxml4j.opc.OPCPackage;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.ss.util.CellReference;
import org.apache.poi.xssf.binary.XSSFBSharedStringsTable;
import org.apache.poi.xssf.binary.XSSFBSheetHandler;
import org.apache.poi.xssf.binary.XSSFBStylesTable;
import org.apache.poi.xssf.eventusermodel.XSSFBReader;
import org.apache.poi.xssf.eventusermodel.XSSFSheetXMLHandler;
import org.apache.poi.xssf.usermodel.XSSFComment;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;

import java.io.InputStream;
import java.util.Map;
import java.util.TreeMap;

/**
 * .xlsb(Excel Binary Workbook) 첫 시트를 XSSFWorkbook 형태로 변환한다.
 * Apache POI는 xlsb Usermodel 미지원이므로 XSSFBReader(이벤트)로 셀 값을 수집한다.
 */
public final class XlsbWorkbookLoader {

    private XlsbWorkbookLoader() {
    }

    public static Workbook loadFirstSheetAsWorkbook(InputStream inputStream) throws Exception {
        try (OPCPackage pkg = OPCPackage.open(inputStream)) {
            XSSFBReader reader = new XSSFBReader(pkg);
            XSSFBSharedStringsTable sst = new XSSFBSharedStringsTable(pkg);
            XSSFBStylesTable styles = reader.getXSSFBStylesTable();
            XSSFBReader.SheetIterator sheets = (XSSFBReader.SheetIterator) reader.getSheetsData();
            if (!sheets.hasNext()) {
                throw new IllegalArgumentException("시트가 없습니다.");
            }
            try (InputStream sheetStream = sheets.next()) {
                SheetCollector collector = new SheetCollector();
                XSSFBSheetHandler handler = new XSSFBSheetHandler(
                        sheetStream,
                        styles,
                        sheets.getXSSFBSheetComments(),
                        sst,
                        collector,
                        new DataFormatter(),
                        false
                );
                handler.parse();
                return collector.toWorkbook();
            }
        }
    }

    /** 셀 참조 → (행, 열) 맵 수집 후 메모리 Workbook으로 재구성 */
    private static final class SheetCollector implements XSSFSheetXMLHandler.SheetContentsHandler {
        private final Map<Integer, Map<Integer, String>> rows = new TreeMap<>();

        @Override
        public void startRow(int rowNum) {
            rows.putIfAbsent(rowNum, new TreeMap<>());
        }

        @Override
        public void endRow(int rowNum) {
            // no-op
        }

        @Override
        public void cell(String cellReference, String formattedValue, XSSFComment comment) {
            if (cellReference == null) {
                return;
            }
            CellReference ref = new CellReference(cellReference);
            rows.computeIfAbsent(ref.getRow(), r -> new TreeMap<>())
                    .put((int) ref.getCol(), formattedValue != null ? formattedValue : "");
        }

        Workbook toWorkbook() {
            XSSFWorkbook workbook = new XSSFWorkbook();
            Sheet sheet = workbook.createSheet();
            for (Map.Entry<Integer, Map<Integer, String>> rowEntry : rows.entrySet()) {
                Row row = sheet.createRow(rowEntry.getKey());
                for (Map.Entry<Integer, String> cellEntry : rowEntry.getValue().entrySet()) {
                    String value = cellEntry.getValue();
                    if (value == null || value.isBlank()) {
                        continue;
                    }
                    Cell cell = row.createCell(cellEntry.getKey());
                    String normalized = value.replace(",", "").trim();
                    try {
                        if (normalized.matches("-?\\d+(\\.\\d+)?")) {
                            cell.setCellValue(Double.parseDouble(normalized));
                            continue;
                        }
                    } catch (NumberFormatException ignored) {
                        // 문자열로 저장
                    }
                    cell.setCellValue(value);
                }
            }
            return workbook;
        }
    }
}
