package com.ctl.company.support;

import com.ctl.common.excel.ExcelCellSupport;
import com.ctl.common.excel.ExcelWorkbookReader;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.company.dto.res.PartMasterColumnRes;
import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.FILE_READ_ERROR;
import static com.ctl.common.exception.enums.ExceptionEnum.INVALID_PARAMETER;
import static com.ctl.common.exception.enums.ExceptionEnum.PART_MASTER_COLUMN_HEADER_MISMATCH;
import static com.ctl.common.exception.enums.ExceptionEnum.UPLOAD_DATA_EMPTY;

@Component
@RequiredArgsConstructor
public class PartMasterExcelParser {

    private static final int HEADER_ROW_INDEX = 0;
    private static final int DATA_START_ROW_INDEX = 1;

    private final ExcelWorkbookReader excelWorkbookReader;

    public PartMasterExcelParseResult parse(MultipartFile file, List<PartMasterColumnRes> columnDefs) {
        if (columnDefs == null || columnDefs.isEmpty()) {
            throw new CommonExceptions(INVALID_PARAMETER, " [등록된 파트마스터 컬럼 정의가 없습니다]");
        }

        try (Workbook workbook = excelWorkbookReader.open(file)) {
            Sheet sheet = excelWorkbookReader.getFirstSheet(workbook);
            return parseSheet(sheet, columnDefs);
        } catch (IOException e) {
            throw new CommonExceptions(FILE_READ_ERROR);
        }
    }

    private PartMasterExcelParseResult parseSheet(Sheet sheet, List<PartMasterColumnRes> columnDefs) {
        Row headerRow = sheet.getRow(HEADER_ROW_INDEX);
        if (headerRow == null || ExcelCellSupport.isRowBlank(headerRow)) {
            throw new CommonExceptions(UPLOAD_DATA_EMPTY, " [엑셀 헤더 행이 비어 있습니다]");
        }

        Map<String, PartMasterColumnRes> columnByNormalizedLabel = columnDefs.stream()
                .collect(Collectors.toMap(
                        col -> ExcelCellSupport.normalizeHeader(col.getLabel()),
                        col -> col,
                        (left, right) -> left,
                        LinkedHashMap::new
                ));

        // excelColIndex -> columnDefId
        Map<Integer, Long> columnIndexToDefId = new LinkedHashMap<>();
        Set<String> unmatchedHeaders = new LinkedHashSet<>();
        Set<String> seenNormalizedHeaders = new LinkedHashSet<>();

        short lastCellNum = headerRow.getLastCellNum();
        for (int colIndex = 0; colIndex < lastCellNum; colIndex++) {
            String header = ExcelCellSupport.getStringCellValue(headerRow, colIndex);
            if (header.isBlank()) {
                continue;
            }

            String normalized = ExcelCellSupport.normalizeHeader(header);
            if (!seenNormalizedHeaders.add(normalized)) {
                throw new CommonExceptions(
                        PART_MASTER_COLUMN_HEADER_MISMATCH,
                        " [중복 헤더: " + header + "]"
                );
            }

            PartMasterColumnRes matched = columnByNormalizedLabel.get(normalized);
            if (matched == null) {
                unmatchedHeaders.add(header);
                continue;
            }
            columnIndexToDefId.put(colIndex, matched.getId());
        }

        if (!unmatchedHeaders.isEmpty()) {
            throw new CommonExceptions(
                    PART_MASTER_COLUMN_HEADER_MISMATCH,
                    " [미매핑 헤더: " + String.join(", ", unmatchedHeaders) + "]"
            );
        }

        if (columnIndexToDefId.isEmpty()) {
            throw new CommonExceptions(UPLOAD_DATA_EMPTY, " [매핑 가능한 엑셀 헤더가 없습니다]");
        }

        List<Map<Long, String>> rows = new ArrayList<>();
        for (int rowIndex = DATA_START_ROW_INDEX; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
            Row row = sheet.getRow(rowIndex);
            if (ExcelCellSupport.isRowBlank(row)) {
                continue;
            }

            Map<Long, String> valuesByColumnDefId = new HashMap<>();
            for (Map.Entry<Integer, Long> entry : columnIndexToDefId.entrySet()) {
                String cellValue = ExcelCellSupport.getStringCellValue(row, entry.getKey());
                valuesByColumnDefId.put(entry.getValue(), cellValue.isBlank() ? null : cellValue);
            }
            rows.add(valuesByColumnDefId);
        }

        if (rows.isEmpty()) {
            throw new CommonExceptions(UPLOAD_DATA_EMPTY);
        }

        return PartMasterExcelParseResult.builder()
                .rows(rows)
                .build();
    }
}
