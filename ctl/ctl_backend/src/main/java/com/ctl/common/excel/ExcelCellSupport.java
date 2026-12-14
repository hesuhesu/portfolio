package com.ctl.common.excel;

import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.DataFormatter;
import org.apache.poi.ss.usermodel.FormulaEvaluator;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;

public final class ExcelCellSupport {

    private static final DataFormatter DATA_FORMATTER = new DataFormatter(Locale.KOREA);

    private ExcelCellSupport() {
    }

    public static String getStringCellValue(Cell cell) {
        if (cell == null) {
            return "";
        }
        return DATA_FORMATTER.formatCellValue(cell).trim();
    }

    public static String getStringCellValue(Row row, int columnIndex) {
        if (row == null) {
            return "";
        }
        return getStringCellValue(row.getCell(columnIndex));
    }

    public static boolean isRowBlank(Row row) {
        if (row == null) {
            return true;
        }

        int firstCellNum = row.getFirstCellNum();
        int lastCellNum = row.getLastCellNum();
        if (firstCellNum < 0 || lastCellNum <= firstCellNum) {
            return true;
        }

        for (int i = firstCellNum; i < lastCellNum; i++) {
            if (!getStringCellValue(row.getCell(i)).isBlank()) {
                return false;
            }
        }
        return true;
    }

    public static int countNonBlankRows(Sheet sheet, int startRowIndex) {
        int count = 0;
        for (int rowIndex = startRowIndex; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
            Row row = sheet.getRow(rowIndex);
            if (!isRowBlank(row)) {
                count++;
            }
        }
        return count;
    }

    public static Optional<String> findLabeledValueInRow(Row row, String label) {
        if (row == null || label == null || label.isBlank()) {
            return Optional.empty();
        }

        String normalizedLabel = normalizeHeader(label);

        for (int columnIndex = row.getFirstCellNum(); columnIndex < row.getLastCellNum(); columnIndex++) {
            String cellValue = getStringCellValue(row.getCell(columnIndex));
            if (cellValue.isBlank()) {
                continue;
            }

            String normalizedCellValue = normalizeHeader(cellValue);
            if (normalizedCellValue.equals(normalizedLabel)) {
                for (int valueColumnIndex = columnIndex + 1; valueColumnIndex < row.getLastCellNum(); valueColumnIndex++) {
                    String value = getStringCellValue(row.getCell(valueColumnIndex));
                    if (!value.isBlank()) {
                        return Optional.of(value);
                    }
                }
                return Optional.empty();
            }

            if (normalizedCellValue.startsWith(normalizedLabel)) {
                String remainder = cellValue.substring(label.length()).replace(":", "").trim();
                if (!remainder.isBlank()) {
                    return Optional.of(remainder);
                }
            }
        }

        return Optional.empty();
    }

    public static Optional<Integer> findColumnIndex(Row row, String... headerNames) {
        if (row == null || headerNames == null) {
            return Optional.empty();
        }

        for (int columnIndex = row.getFirstCellNum(); columnIndex < row.getLastCellNum(); columnIndex++) {
            String cellValue = normalizeHeader(getStringCellValue(row.getCell(columnIndex)));
            if (cellValue.isBlank()) {
                continue;
            }

            for (String headerName : headerNames) {
                if (cellValue.equals(normalizeHeader(headerName))) {
                    return Optional.of(columnIndex);
                }
            }
        }

        return Optional.empty();
    }

    public static Map<String, Integer> mapHeaderColumns(Row headerRow, String... headerNames) {
        Map<String, Integer> columnMap = new HashMap<>();
        if (headerRow == null || headerNames == null) {
            return columnMap;
        }

        for (String headerName : headerNames) {
            findColumnIndex(headerRow, headerName).ifPresent(index -> columnMap.put(normalizeHeader(headerName), index));
        }
        return columnMap;
    }

    public static boolean looksLikeHeaderRow(Row row, String... headerNames) {
        return findColumnIndex(row, headerNames).isPresent();
    }

    public static void evaluateAllFormulas(Workbook workbook) {
        FormulaEvaluator evaluator = workbook.getCreationHelper().createFormulaEvaluator();
        for (int sheetIndex = 0; sheetIndex < workbook.getNumberOfSheets(); sheetIndex++) {
            Sheet sheet = workbook.getSheetAt(sheetIndex);
            for (Row row : sheet) {
                for (Cell cell : row) {
                    if (cell.getCellType() == org.apache.poi.ss.usermodel.CellType.FORMULA) {
                        evaluator.evaluateFormulaCell(cell);
                    }
                }
            }
        }
    }

    public static String normalizeHeader(String value) {
        if (value == null) {
            return "";
        }
        return value.trim().replaceAll("\\s+", " ").toUpperCase(Locale.ROOT);
    }
}
