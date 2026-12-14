package com.straumann.common.file.excel;

import com.straumann.common.file.excel.dto.RowContext;
import com.straumann.common.file.validator.FileValidator;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;

@Component
@RequiredArgsConstructor
@Slf4j
public class ExcelUtil {
    private final DataFormatter formatter = new DataFormatter();
    private final FileValidator fileValidator;

    public String getString(Cell cell) {
        if (cell == null) return null;
        return formatter.formatCellValue(cell).trim();
    }

    public Integer getInteger(Cell cell) {
        if (cell == null) return null;

        if (cell.getCellType() == CellType.NUMERIC && !DateUtil.isCellDateFormatted(cell)) {
            return (int) Math.round(cell.getNumericCellValue());
        }

        String s = getString(cell);
        if (s == null || s.isBlank()) return null;

        s = s.replace(",", "").replace(" ", "").trim();
        boolean negative = false;
        if (s.startsWith("(") && s.endsWith(")")) {
            negative = true;
            s = s.substring(1, s.length() - 1);
        }
        if (s.isBlank()) return null;

        int value = (int) Math.round(Double.parseDouble(s));
        return negative ? -value : value;
    }

    public LocalDateTime getDateTime(Cell cell) {
        if (cell == null) {
            return null;
        }

        // 1. 엑셀 날짜 셀
        if (cell.getCellType() == CellType.NUMERIC && DateUtil.isCellDateFormatted(cell)) {
            return cell.getLocalDateTimeCellValue();
        }

        // 2. 문자열
        String value = formatter.formatCellValue(cell).trim();
        if (value.isBlank()) {
            return null;
        }

        List<DateTimeFormatter> formatters = List.of(
                DateTimeFormatter.ofPattern("M/d/yy"),
                DateTimeFormatter.ofPattern("MM/dd/yy"),
                DateTimeFormatter.ofPattern("d.M.yyyy"),
                DateTimeFormatter.ofPattern("dd.MM.yyyy")
        );

        for (DateTimeFormatter formatter : formatters) {
            try {
                return LocalDate.parse(value, formatter).atStartOfDay();
            } catch (Exception ignored) {
            }
        }

        throw new IllegalArgumentException("날짜 변환 실패: " + value);
    }

    public LocalDate getDate(Cell cell) {
        if (cell == null) return null;

        // 1. 엑셀 날짜 타입
        if (cell.getCellType() == CellType.NUMERIC && DateUtil.isCellDateFormatted(cell)) {
            return cell.getLocalDateTimeCellValue().toLocalDate();
        }

        String value = formatter.formatCellValue(cell).trim();
        if (value.isBlank()) return null;

        DateTimeFormatter[] formatters = new DateTimeFormatter[]{
                DateTimeFormatter.ofPattern("yyyy.MM.dd"),
                DateTimeFormatter.ofPattern("yyyy-MM-dd"),
                DateTimeFormatter.ofPattern("M/d/yy")
        };

        for (DateTimeFormatter f : formatters) {
            try {
                return LocalDate.parse(value, f);
            } catch (Exception ignored) {}
        }

        throw new IllegalArgumentException("날짜 변환 실패: " + value);
    }

    public String getString(Row row, Map<String, Integer> headerMap, String columnName) {
        Integer idx = headerMap.get(columnName);
        if (idx == null) {
            log.warn("getString 오류 - 컬럼 없음");
            throw new RuntimeException("컬럼 없음: " + columnName);
        }
        return getString(row.getCell(idx));
    }

    public Integer getInteger(Row row, Map<String, Integer> headerMap, String columnName) {
        Integer idx = headerMap.get(columnName);
        if (idx == null) {
            log.warn("getInteger 오류 - 컬럼 없음");
            throw new RuntimeException("컬럼 없음: " + columnName);
        }
        return getInteger(row.getCell(idx));
    }

    public LocalDateTime getDateTime(Row row, Map<String, Integer> headerMap, String columnName) {
        Integer idx = headerMap.get(columnName);
        if (idx == null) {
            log.warn("getDateTime 오류 - 컬럼 없음");
            throw new RuntimeException("컬럼 없음: " + columnName);
        }
        return getDateTime(row.getCell(idx));
    }

    public LocalDate getDate(Row row, Map<String, Integer> headerMap, String columnName) {
        Integer idx = headerMap.get(columnName);
        if (idx == null) {
            log.warn("getDate 오류 - 컬럼 없음");
            throw new RuntimeException("컬럼 없음: " + columnName);
        }
        return getDate(row.getCell(idx));
    }

    public <T> List<T> readSheet(
            Sheet sheet,
            Function<RowContext, T> rowMapper
    ) {
        List<T> result = new ArrayList<>();

        for (int r = 1; r <= sheet.getLastRowNum(); r++) {
            Row row = sheet.getRow(r);
            if (row == null || fileValidator.isRowEmpty(row)) continue;

            try {
                T mapped = rowMapper.apply(new RowContext(row, r));
                if (mapped != null) {
                    result.add(mapped);
                }
            } catch (Exception e) {
                throw new RuntimeException("엑셀 " + (r + 1) + "행 처리 중 오류", e);
            }
        }

        return result;
    }

    public <T> List<T> readSheet(
            Sheet sheet,
            Function<RowContext, T> rowMapper,
            int startRow
    ) {
        List<T> result = new ArrayList<>();

        for (int r = startRow; r <= sheet.getLastRowNum(); r++) {
            Row row = sheet.getRow(r);
            if (row == null || fileValidator.isRowEmpty(row)) continue;

            try {
                T mapped = rowMapper.apply(new RowContext(row, r));
                if (mapped != null) {
                    result.add(mapped);
                }
            } catch (Exception e) {
                throw new RuntimeException("엑셀 " + (r + 1) + "행 처리 중 오류", e);
            }
        }

        return result;
    }

    public Map<String, Integer> createHeaderMap(Sheet sheet) {
        Row headerRow = sheet.getRow(0);
        Map<String, Integer> headerMap = new HashMap<>();

        for (int i = 0; i < headerRow.getLastCellNum(); i++) {
            String headerName = getString(headerRow.getCell(i));
            if (headerName != null && !headerName.isBlank()) {
                headerMap.put(headerName.trim(), i);
            }
        }

        return headerMap;
    }

    public Map<String, Integer> createHeaderMap(Sheet sheet, String firstHeaderName) {
        int rowNum = findHeaderRowIndex(sheet, firstHeaderName);
        Row headerRow = sheet.getRow(rowNum);

        Map<String, Integer> headerMap = new HashMap<>();

        for (int i = 0; i < headerRow.getLastCellNum(); i++) {
            String headerName = getString(headerRow.getCell(i));
            if (headerName != null && !headerName.isBlank()) {
                headerMap.put(headerName.trim(), i);
            }
        }

        return headerMap;
    }

    public int findHeaderRowIndex(Sheet sheet, String headerName) {
        for (int i = 0; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) continue;

            for (int j = 0; j < row.getLastCellNum(); j++) {
                String value = getString(row.getCell(j));
                if(value == null) continue;
                if (headerName.equalsIgnoreCase(value.trim())) {
                    return i;
                }
            }
        }
        return -1;
    }
}
