package com.ctl.declaration.support;

import com.ctl.common.entity.ImportDeclarationHeader;
import com.ctl.common.entity.ImportDeclarationLine;
import com.ctl.common.entity.ImportDeclarationSpec;
import com.ctl.common.excel.ExcelCellSupport;
import com.ctl.common.excel.ExcelWorkbookReader;
import com.ctl.common.exception.CommonExceptions;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.springframework.beans.BeanWrapper;
import org.springframework.beans.BeanWrapperImpl;
import org.springframework.stereotype.Component;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.DUPLICATE_KEY;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_FORMAT;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.declaration.support.ImportDeclarationExcelLayout.DATA_START_ROW_INDEX;
import static com.ctl.declaration.support.ImportDeclarationExcelLayout.HEADER_ROW_INDEX;
import static com.ctl.declaration.support.ImportDeclarationExcelLayout.LINE_NO_2_HEADER;
import static com.ctl.declaration.support.ImportDeclarationExcelLayout.MANAGEMENT_NO_HEADER;
import static com.ctl.declaration.support.ImportDeclarationExcelLayout.ROW_NO_HEADER;

@Component
@RequiredArgsConstructor
public class ImportDeclarationExcelParser {

    private final ExcelWorkbookReader excelWorkbookReader;

    public ImportDeclarationExcelParseResult parse(MultipartFile file) throws IOException {
        return parse(file.getOriginalFilename(), file.getInputStream());
    }

    public ImportDeclarationExcelParseResult parse(String fileName, InputStream inputStream) throws IOException {
        try (Workbook workbook = excelWorkbookReader.open(fileName, inputStream)) {
            Sheet sheet = excelWorkbookReader.getFirstSheet(workbook);
            return parseSheet(sheet);
        }
    }

    private ImportDeclarationExcelParseResult parseSheet(Sheet sheet) {
        Row headerRow = sheet.getRow(HEADER_ROW_INDEX);
        if (headerRow == null) {
            throw new CommonExceptions(INVALID_FORMAT, " [엑셀 헤더 행이 없습니다]");
        }

        Map<Integer, ImportDeclarationExcelLayout.ColumnMeta> columnMetas = resolveColumnMetas(headerRow);
        Integer managementNoCol = findHeaderColumn(headerRow, MANAGEMENT_NO_HEADER);
        Integer lineNo2Col = findHeaderColumn(headerRow, LINE_NO_2_HEADER);
        Integer rowNoCol = findHeaderColumn(headerRow, ROW_NO_HEADER);

        if (managementNoCol == null || lineNo2Col == null || rowNoCol == null) {
            throw new CommonExceptions(
                    INVALID_FORMAT,
                    " [필수 헤더(관리번호, 란번호2, 행번호)를 찾을 수 없습니다]"
            );
        }

        Map<String, ImportDeclarationExcelRow> rowsByKey = new LinkedHashMap<>();
        for (int rowIndex = DATA_START_ROW_INDEX; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
            Row row = sheet.getRow(rowIndex);
            if (ExcelCellSupport.isRowBlank(row)) {
                continue;
            }

            String managementNo = blankToNull(ExcelCellSupport.getStringCellValue(row, managementNoCol));
            String lineNo2 = blankToNull(ExcelCellSupport.getStringCellValue(row, lineNo2Col));
            String rowNo = blankToNull(ExcelCellSupport.getStringCellValue(row, rowNoCol));

            if (!StringUtils.hasText(managementNo)) {
                throw new CommonExceptions(
                        INVALID_PARAMETER,
                        " [관리번호가 비어 있습니다: row=" + (rowIndex + 1) + "]"
                );
            }
            if (!StringUtils.hasText(lineNo2)) {
                throw new CommonExceptions(
                        INVALID_PARAMETER,
                        " [란번호2가 비어 있습니다: row=" + (rowIndex + 1) + "]"
                );
            }
            if (!StringUtils.hasText(rowNo)) {
                throw new CommonExceptions(
                        INVALID_PARAMETER,
                        " [행번호가 비어 있습니다: row=" + (rowIndex + 1) + "]"
                );
            }

            // 업무키: 관리번호 + 란번호2 + 행번호
            String key = managementNo + "|" + lineNo2 + "|" + rowNo;
            if (rowsByKey.containsKey(key)) {
                throw new CommonExceptions(
                        DUPLICATE_KEY,
                        " [파일 내 중복 행입니다: 관리번호=" + managementNo
                                + ", 란번호2=" + lineNo2
                                + ", 행번호=" + rowNo
                                + ", row=" + (rowIndex + 1) + "]"
                );
            }

            ImportDeclarationExcelRow parsed = buildRow(row, columnMetas, managementNo, lineNo2, rowNo);
            rowsByKey.put(key, parsed);
        }

        List<ImportDeclarationExcelRow> rows = new ArrayList<>(rowsByKey.values());
        return ImportDeclarationExcelParseResult.builder()
                .totalDataRows(rows.size())
                .rows(rows)
                .build();
    }

    private ImportDeclarationExcelRow buildRow(
            Row row,
            Map<Integer, ImportDeclarationExcelLayout.ColumnMeta> columnMetas,
            String managementNo,
            String lineNo2,
            String rowNo
    ) {
        ImportDeclarationHeader header = new ImportDeclarationHeader();
        ImportDeclarationLine line = new ImportDeclarationLine();
        ImportDeclarationSpec spec = new ImportDeclarationSpec();

        BeanWrapper headerWrapper = new BeanWrapperImpl(header);
        BeanWrapper lineWrapper = new BeanWrapperImpl(line);
        BeanWrapper specWrapper = new BeanWrapperImpl(spec);

        for (Map.Entry<Integer, ImportDeclarationExcelLayout.ColumnMeta> entry : columnMetas.entrySet()) {
            ImportDeclarationExcelLayout.ColumnMeta meta = entry.getValue();
            String raw = ExcelCellSupport.getStringCellValue(row, entry.getKey());
            Object value = meta.decimal() ? parseDecimal(raw) : blankToNull(raw);
            switch (meta.target()) {
                case HEADER -> setProperty(headerWrapper, meta.fieldName(), value);
                case LINE -> setProperty(lineWrapper, meta.fieldName(), value);
                case SPEC -> setProperty(specWrapper, meta.fieldName(), value);
            }
        }

        // 세 테이블 공통 업무키
        header.setManagementNo(managementNo);
        header.setLineNo(lineNo2);
        header.setRowNo(rowNo);
        line.setManagementNo(managementNo);
        line.setLineNo(lineNo2);
        line.setRowNo(rowNo);
        spec.setManagementNo(managementNo);
        spec.setLineNo(lineNo2);
        spec.setRowNo(rowNo);

        return ImportDeclarationExcelRow.builder()
                .header(header)
                .line(line)
                .spec(spec)
                .build();
    }

    private Map<Integer, ImportDeclarationExcelLayout.ColumnMeta> resolveColumnMetas(Row headerRow) {
        Map<Integer, ImportDeclarationExcelLayout.ColumnMeta> result = new HashMap<>();
        Map<String, ImportDeclarationExcelLayout.ColumnMeta> columns = ImportDeclarationExcelLayout.columns();

        for (int columnIndex = headerRow.getFirstCellNum(); columnIndex < headerRow.getLastCellNum(); columnIndex++) {
            String headerName = ExcelCellSupport.getStringCellValue(headerRow.getCell(columnIndex));
            if (!StringUtils.hasText(headerName)) {
                continue;
            }
            ImportDeclarationExcelLayout.ColumnMeta meta = columns.get(ImportDeclarationExcelLayout.normalize(headerName));
            if (meta != null) {
                result.put(columnIndex, meta);
            }
        }
        return result;
    }

    private Integer findHeaderColumn(Row headerRow, String headerName) {
        String normalized = ImportDeclarationExcelLayout.normalize(headerName);
        for (int columnIndex = headerRow.getFirstCellNum(); columnIndex < headerRow.getLastCellNum(); columnIndex++) {
            String cell = ImportDeclarationExcelLayout.normalize(
                    ExcelCellSupport.getStringCellValue(headerRow.getCell(columnIndex))
            );
            if (normalized.equals(cell)) {
                return columnIndex;
            }
        }
        return null;
    }

    private void setProperty(BeanWrapper wrapper, String fieldName, Object value) {
        if (!wrapper.isWritableProperty(fieldName)) {
            return;
        }
        wrapper.setPropertyValue(fieldName, value);
    }

    private BigDecimal parseDecimal(String raw) {
        if (!StringUtils.hasText(raw)) {
            return null;
        }
        String normalized = raw.trim()
                .replace(",", "")
                .replace(" ", "");
        if (normalized.isEmpty() || "-".equals(normalized)) {
            return null;
        }
        try {
            return new BigDecimal(normalized);
        } catch (NumberFormatException e) {
            return null;
        }
    }

    private String blankToNull(String value) {
        if (!StringUtils.hasText(value)) {
            return null;
        }
        return value.trim();
    }
}
