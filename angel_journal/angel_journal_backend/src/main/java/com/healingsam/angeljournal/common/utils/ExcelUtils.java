package com.healingsam.angeljournal.common.utils;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.IdentityHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.WeakHashMap;
import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.util.CellRangeAddress;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.ss.util.RegionUtil;
import org.apache.poi.xssf.usermodel.XSSFCell;
import org.apache.poi.xssf.usermodel.XSSFRow;
import org.apache.poi.xssf.usermodel.XSSFSheet;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.jodconverter.core.document.DefaultDocumentFormatRegistry;
import org.jodconverter.core.office.OfficeException;
import org.jodconverter.local.LocalConverter;
import org.jodconverter.local.office.LocalOfficeManager;


public class ExcelUtils {
    private static final String STYLE_VARIANT_TOP_THICK = "top_thick";
    private static final String STYLE_VARIANT_CENTER = "center";
    private static final String STYLE_VARIANT_BOLD = "bold";
    private static final String STYLE_VARIANT_BOLD_CENTER = "bold_center";

    private static final Map<Workbook, Map<StyleVariantKey, CellStyle>> STYLE_VARIANT_CACHE =
        new WeakHashMap<>();
    private static final Map<Workbook, Map<Font, Font>> BOLD_FONT_CACHE = new WeakHashMap<>();
    private static final Map<Workbook, CellStyle> EMPTY_STYLE_CACHE = new WeakHashMap<>();

    private static final class StyleVariantKey {
        private final CellStyle baseStyle;
        private final String variant;

        private StyleVariantKey(CellStyle baseStyle, String variant) {
            this.baseStyle = baseStyle;
            this.variant = variant;
        }

        @Override
        public boolean equals(Object obj) {
            if (this == obj) {
                return true;
            }
            if (!(obj instanceof StyleVariantKey other)) {
                return false;
            }
            return this.baseStyle == other.baseStyle && Objects.equals(this.variant, other.variant);
        }

        @Override
        public int hashCode() {
            return (31 * System.identityHashCode(baseStyle)) + variant.hashCode();
        }
    }

    private static CellStyle getOrCreateEmptyBaseStyle(Workbook wb) {
        synchronized (EMPTY_STYLE_CACHE) {
            return EMPTY_STYLE_CACHE.computeIfAbsent(wb, key -> key.createCellStyle());
        }
    }

    private static CellStyle getOrCreateStyleVariant(
        Workbook wb,
        CellStyle rawBaseStyle,
        String variant
    ) {
        CellStyle baseStyle = rawBaseStyle == null ? getOrCreateEmptyBaseStyle(wb) : rawBaseStyle;
        StyleVariantKey key = new StyleVariantKey(baseStyle, variant);

        synchronized (STYLE_VARIANT_CACHE) {
            Map<StyleVariantKey, CellStyle> workbookCache =
                STYLE_VARIANT_CACHE.computeIfAbsent(wb, k -> new HashMap<>());
            CellStyle cached = workbookCache.get(key);
            if (cached != null) {
                return cached;
            }

            CellStyle newStyle = wb.createCellStyle();
            newStyle.cloneStyleFrom(baseStyle);

            switch (variant) {
                case STYLE_VARIANT_TOP_THICK:
                    newStyle.setBorderTop(BorderStyle.THICK);
                    break;
                case STYLE_VARIANT_CENTER:
                    newStyle.setAlignment(HorizontalAlignment.CENTER);
                    newStyle.setVerticalAlignment(VerticalAlignment.CENTER);
                    break;
                case STYLE_VARIANT_BOLD:
                case STYLE_VARIANT_BOLD_CENTER:
                    applyBoldFont(wb, baseStyle, newStyle);
                    if (STYLE_VARIANT_BOLD_CENTER.equals(variant)) {
                        newStyle.setAlignment(HorizontalAlignment.CENTER);
                        newStyle.setVerticalAlignment(VerticalAlignment.CENTER);
                    }
                    break;
                default:
                    break;
            }

            workbookCache.put(key, newStyle);
            return newStyle;
        }
    }

    private static void applyBoldFont(Workbook wb, CellStyle baseStyle, CellStyle targetStyle) {
        Font baseFont = wb.getFontAt(baseStyle.getFontIndexAsInt());
        synchronized (BOLD_FONT_CACHE) {
            Map<Font, Font> workbookFontCache =
                BOLD_FONT_CACHE.computeIfAbsent(wb, k -> new IdentityHashMap<>());
            Font boldFont = workbookFontCache.get(baseFont);
            if (boldFont == null) {
                Font newFont = wb.createFont();
                newFont.setBold(true);
                newFont.setFontName(baseFont.getFontName());
                newFont.setFontHeight(baseFont.getFontHeight());
                newFont.setItalic(baseFont.getItalic());
                newFont.setColor(baseFont.getColor());
                newFont.setStrikeout(baseFont.getStrikeout());
                newFont.setUnderline(baseFont.getUnderline());
                workbookFontCache.put(baseFont, newFont);
                boldFont = newFont;
            }
            targetStyle.setFont(boldFont);
        }
    }

    /**
     * Apache POI의 열 인덱스를 실제 엑셀 열 이름(A, B, ..., BN 등)으로 변환
     *
     * @param index 0부터 시작하는 열 인덱스 (예: 0 → A, 1 → B, ..., 39 → BN)
     * @return 엑셀에서 보이는 열 이름
     */
    public static String getColumnName(int index) {
        StringBuilder columnName = new StringBuilder();
        int num = index;

        while (num >= 0) {
            int rem = num % 26;
            columnName.insert(0, (char) (rem + 'A'));
            num = (num / 26) - 1;
        }

        return columnName.toString();
    }

    /**
     * 실제 엑셀 열 이름(예: "BN")을 POI 열 인덱스(int, 0-based)로 변환
     *
     * @param column 엑셀 열 이름 (대소문자 무관)
     * @return 0-based 열 인덱스 (예: "A" → 0, "BN" → 39)
     */
    public static int getColumnIndex(String column) {
        int index = 0;
        for (int i = 0; i < column.length(); i++) {
            char c = Character.toUpperCase(column.charAt(i));
            index = index * 26 + (c - 'A' + 1);
        }
        return index - 1; // 0-based
    }

    /**
     * 지정한 행 바로 아래에 행을 삽입하면서 기존 행의 스타일/병합까지 복사
     *
     * @param sheet      대상 시트
     * @param baseRowIdx 복사할 기준 행 번호 (0부터 시작)
     * @param insertCnt  삽입할 행 수
     */
    public static void insertRowsWithStyle(Sheet sheet, int baseRowIdx, int insertCnt) {
        int insertStart = baseRowIdx + 1;
        int lastRow = sheet.getLastRowNum();

        // 1. 기존 행들 아래로 밀기
        if (insertStart <= lastRow) {
            sheet.shiftRows(insertStart, lastRow, insertCnt, true, true);
        }

        // 2. 기준 행의 병합 셀 복사
        List<CellRangeAddress> mergedRegions = sheet.getMergedRegions();
        for (CellRangeAddress region : mergedRegions) {
            if (region.getFirstRow() == baseRowIdx) {
                for (int i = 0; i < insertCnt; i++) {
                    CellRangeAddress newRegion = new CellRangeAddress(insertStart + i,
                        insertStart + i, region.getFirstColumn(), region.getLastColumn());
                    sheet.addMergedRegion(newRegion);
                }
            }
        }

        // 3. 행 복사 수행
        for (int i = 0; i < insertCnt; i++) {
            copyRowStyleAndCells(sheet, baseRowIdx, insertStart + i);
        }
    }

    /**
     * 기준 행의 셀 구조 및 스타일을 새 행에 복사
     */
    public static void copyRowStyleAndCells(Sheet sheet, int rowFromIdx, int rowToIdx) {
        Row sourceRow = sheet.getRow(rowFromIdx);
        if (sourceRow == null) {
            return;
        }

        Row newRow = sheet.createRow(rowToIdx);
        newRow.setHeight(sourceRow.getHeight());

        for (int i = 0; i < sourceRow.getLastCellNum(); i++) {
            Cell oldCell = sourceRow.getCell(i);
            if (oldCell == null) {
                continue;
            }

            Cell newCell = newRow.createCell(i);
            newCell.setCellStyle(oldCell.getCellStyle()); // 스타일 복사

            // 선택적으로 기존 값을 복사하고 싶다면 여기에 추가
            // newCell.setCellValue(oldCell.toString());
        }
    }

    public static void copyTemplateRowsRepeatedly(Sheet sheet, int srcStartRow, int srcEndRow,
        int destStartRow, int repeatCount) {
        int rowCount = srcEndRow - srcStartRow + 1;

        // 전체 shift 미리 (덮어쓰기 방지)
        sheet.shiftRows(destStartRow, sheet.getLastRowNum(), rowCount * repeatCount, true, false);

        for (int i = 0; i < repeatCount; i++) {
            int blockStartRow = destStartRow + (i * rowCount);

            for (int r = 0; r < rowCount; r++) {
                Row srcRow = sheet.getRow(srcStartRow + r);
                if (srcRow == null) {
                    continue;
                }

                Row destRow = sheet.createRow(blockStartRow + r);
                destRow.setHeight(srcRow.getHeight());

                for (int c = srcRow.getFirstCellNum(); c < srcRow.getLastCellNum(); c++) {
                    Cell srcCell = srcRow.getCell(c);
                    if (srcCell == null) {
                        continue;
                    }

                    Cell destCell = destRow.createCell(c);
                    copyCellContents(srcCell, destCell);
                }
            }

            // 병합 셀도 함께 복사
            for (int m = 0; m < sheet.getNumMergedRegions(); m++) {
                CellRangeAddress cra = sheet.getMergedRegion(m);
                if (cra.getFirstRow() >= srcStartRow && cra.getLastRow() <= srcEndRow) {
                    int rowShift = blockStartRow - srcStartRow;
                    CellRangeAddress newCra = new CellRangeAddress(cra.getFirstRow() + rowShift,
                        cra.getLastRow() + rowShift, cra.getFirstColumn(), cra.getLastColumn());

                    // 겹치지 않을 경우만 추가
                    if (sheet.getMergedRegions().stream()
                        .noneMatch(existing -> existing.intersects(newCra))) {
                        sheet.addMergedRegion(newCra);
                    }
                }
            }
        }
    }

    // 셀 복사 메소드 분리
    private static void copyCellContents(Cell srcCell, Cell destCell) {
        destCell.setCellStyle(srcCell.getCellStyle());

        switch (srcCell.getCellType()) {
            case STRING -> destCell.setCellValue(srcCell.getStringCellValue());
            case NUMERIC -> destCell.setCellValue(srcCell.getNumericCellValue());
            case BOOLEAN -> destCell.setCellValue(srcCell.getBooleanCellValue());
            case FORMULA -> destCell.setCellFormula(srcCell.getCellFormula());
            case ERROR -> destCell.setCellErrorValue(srcCell.getErrorCellValue());
            case BLANK -> destCell.setBlank();
        }
    }

    //    public static String getStringCellValue(Cell cell) {
//        if (cell == null) {
//            return null;
//        }
//        cell.setCellType(CellType.STRING);
//        return cell.getStringCellValue().trim();
//    }
//    
    public static String getStringCellValue(Cell cell) {
        if (cell == null) {
            return "";
        }

        DataFormatter formatter = new DataFormatter();
        return formatter.formatCellValue(cell).trim();
    }

    public static boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }


    /**
     * byte[] 형태의 엑셀 파일을 PDF로 변환
     *
     * @param excelBytes 엑셀 파일
     * @return
     * @throws Exception
     */
    public static byte[] convertExcelBytesToPdfBytes(byte[] excelBytes) {

        LocalOfficeManager officeManager = LocalOfficeManager.install();

        try {
            officeManager.start();
        } catch (OfficeException e) {
            throw new RuntimeException(e);
        }

        try {
            ByteArrayInputStream excelInput = new ByteArrayInputStream(excelBytes);
            ByteArrayOutputStream pdfOutput = new ByteArrayOutputStream();

            LocalConverter.builder().build().convert(excelInput)
                .as(DefaultDocumentFormatRegistry.XLSX).to(pdfOutput)
                .as(DefaultDocumentFormatRegistry.PDF).execute();

            return pdfOutput.toByteArray();
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException(e);
        } finally {
            try {
                officeManager.stop();
            } catch (OfficeException e) {
                throw new RuntimeException(e);
            }
        }
    }

    /**
     * 엑셀에서 행 우클릭 → 삽입을 n번 반복한 것과 동일한 동작
     *
     * @param sheet    대상 시트
     * @param rowIndex 삽입 기준 행 (0-based, 이 행 위에 삽입됨)
     * @param count    삽입 횟수
     */
    public static void insertRowLikeExcelNTimes(
        Sheet sheet,
        int rowIndex,
        int count
    ) {
        if (count <= 0) {
            return;
        }

        int lastRow = sheet.getLastRowNum();

        // 엑셀 UI는 "한 행 삽입"을 여러 번 반복하는 개념
        sheet.shiftRows(
            rowIndex,
            lastRow,
            count,
            true,
            false
        );

        // count만큼 빈 행 생성
        for (int i = 0; i < count; i++) {
            sheet.createRow(rowIndex + i);
        }
    }

    // N번(index) 시트만 남기고 모두 삭제 후 그 시트 get
    public static Sheet keepOnlySheetAndGet(
        Workbook workbook,
        int keepIndex // 남길 sheet index (0-based)
    ) {
        int sheetCount = workbook.getNumberOfSheets();

        if (keepIndex < 0 || keepIndex >= sheetCount) {
            throw new IllegalArgumentException("유효하지 않은 sheet index: " + keepIndex);
        }

        // 뒤에서부터 삭제 (중요!)
        for (int i = sheetCount - 1; i >= 0; i--) {
            if (i != keepIndex) {
                workbook.removeSheetAt(i);
            }
        }

        // 이제 sheet는 1개만 남고, index는 0
        return workbook.getSheetAt(0);
    }

    public static void copyRowsWithAllStyles(
        Workbook workbook,
        int sourceSheetIndex,
        int startRow,
        int endRow,
        int targetSheetIndex,
        int targetStartRow
    ) {

        Sheet sourceSheet = workbook.getSheetAt(sourceSheetIndex);
        Sheet targetSheet = workbook.getSheetAt(targetSheetIndex);

        Row firstRow = sourceSheet.getRow(startRow);
        if (firstRow == null) {
            return;
        }

        short lastCellNum = firstRow.getLastCellNum();

        // 1️⃣ 컬럼 너비 복사
        for (int c = 0; c < lastCellNum; c++) {
            targetSheet.setColumnWidth(c, sourceSheet.getColumnWidth(c));
        }

        int rowOffset = targetStartRow - startRow;
        int targetEndRow = targetStartRow + (endRow - startRow);

        for (int i = targetSheet.getNumMergedRegions() - 1; i >= 0; i--) {
            CellRangeAddress region = targetSheet.getMergedRegion(i);
            if (region.getFirstRow() <= targetEndRow &&
                region.getLastRow() >= targetStartRow) {
                targetSheet.removeMergedRegion(i);
            }
        }

        // 3️⃣ 병합 영역 미리 수집
        List<CellRangeAddress> mergedToCopy = new ArrayList<>();
        for (int i = 0; i < sourceSheet.getNumMergedRegions(); i++) {
            CellRangeAddress region = sourceSheet.getMergedRegion(i);
            if (region.getFirstRow() >= startRow &&
                region.getLastRow() <= endRow) {
                mergedToCopy.add(region);
            }
        }

        // 4️⃣ 행 복사
        for (int r = startRow; r <= endRow; r++) {

            Row srcRow = sourceSheet.getRow(r);
            if (srcRow == null) {
                continue;
            }

            int targetRowNum = r + rowOffset;

            Row oldRow = targetSheet.getRow(targetRowNum);
            if (oldRow != null) {
                targetSheet.removeRow(oldRow);
            }

            Row tgtRow = targetSheet.createRow(targetRowNum);
            tgtRow.setHeight(srcRow.getHeight());

            short srcLastCell = srcRow.getLastCellNum();

            for (int c = 0; c < srcLastCell; c++) {

                Cell srcCell = srcRow.getCell(c);
                if (srcCell == null) {
                    continue;
                }

                Cell tgtCell = tgtRow.createCell(c);

                // 🔥 스타일 clone 제거
                tgtCell.setCellStyle(srcCell.getCellStyle());

                switch (srcCell.getCellType()) {
                    case STRING -> tgtCell.setCellValue(srcCell.getStringCellValue());
                    case NUMERIC -> tgtCell.setCellValue(srcCell.getNumericCellValue());
                    case BOOLEAN -> tgtCell.setCellValue(srcCell.getBooleanCellValue());
                    case FORMULA -> tgtCell.setCellFormula(srcCell.getCellFormula());
                    case ERROR -> tgtCell.setCellErrorValue(srcCell.getErrorCellValue());
                    default -> {
                    }
                }
            }
        }

        // 5️⃣ 병합 복사
        for (CellRangeAddress region : mergedToCopy) {
            targetSheet.addMergedRegion(new CellRangeAddress(
                region.getFirstRow() + rowOffset,
                region.getLastRow() + rowOffset,
                region.getFirstColumn(),
                region.getLastColumn()
            ));
        }
    }

    public static void copyRowsWithAllStylesUnsafe(
        Workbook workbook,
        int sourceSheetIndex,
        int startRow,
        int endRow,
        int targetSheetIndex,
        int targetStartRow
    ) {

        Sheet sourceSheet = workbook.getSheetAt(sourceSheetIndex);
        Sheet targetSheet = workbook.getSheetAt(targetSheetIndex);

        Row firstRow = sourceSheet.getRow(startRow);
        if (firstRow == null) {
            return;
        }

        short lastCellNum = firstRow.getLastCellNum();

        // 1️⃣ 컬럼 너비 복사 (시트 첫 블록일 때만)
        if (targetStartRow == 0 || targetSheet.getPhysicalNumberOfRows() == 0) {
            for (int c = 0; c < lastCellNum; c++) {
                targetSheet.setColumnWidth(c, sourceSheet.getColumnWidth(c));
            }
        }

        int rowOffset = targetStartRow - startRow;
        int targetEndRow = targetStartRow + (endRow - startRow);

        // 2️⃣ 덮어쓰기 영역 병합 제거 (겹침 가능할 때만 스캔)
        if (targetStartRow <= targetSheet.getLastRowNum()) {
            for (int i = targetSheet.getNumMergedRegions() - 1; i >= 0; i--) {
                CellRangeAddress region = targetSheet.getMergedRegion(i);
                if (region.getFirstRow() <= targetEndRow &&
                    region.getLastRow() >= targetStartRow) {
                    targetSheet.removeMergedRegion(i);
                }
            }
        }

        // 3️⃣ 병합 영역 미리 수집
        List<CellRangeAddress> mergedToCopy = new ArrayList<>();
        for (int i = 0; i < sourceSheet.getNumMergedRegions(); i++) {
            CellRangeAddress region = sourceSheet.getMergedRegion(i);
            if (region.getFirstRow() >= startRow &&
                region.getLastRow() <= endRow) {
                mergedToCopy.add(region);
            }
        }

        // 4️⃣ 행 복사
        for (int r = startRow; r <= endRow; r++) {

            Row srcRow = sourceSheet.getRow(r);
            if (srcRow == null) {
                continue;
            }

            int targetRowNum = r + rowOffset;

            Row oldRow = targetSheet.getRow(targetRowNum);
            if (oldRow != null) {
                targetSheet.removeRow(oldRow);
            }

            Row tgtRow = targetSheet.createRow(targetRowNum);
            tgtRow.setHeight(srcRow.getHeight());

            short srcLastCell = srcRow.getLastCellNum();

            for (int c = 0; c < srcLastCell; c++) {

                Cell srcCell = srcRow.getCell(c);
                if (srcCell == null) {
                    continue;
                }

                Cell tgtCell = tgtRow.createCell(c);

                // 🔥 스타일 clone 제거
                tgtCell.setCellStyle(srcCell.getCellStyle());

                switch (srcCell.getCellType()) {
                    case STRING -> tgtCell.setCellValue(srcCell.getStringCellValue());
                    case NUMERIC -> tgtCell.setCellValue(srcCell.getNumericCellValue());
                    case BOOLEAN -> tgtCell.setCellValue(srcCell.getBooleanCellValue());
                    case FORMULA -> tgtCell.setCellFormula(srcCell.getCellFormula());
                    case ERROR -> tgtCell.setCellErrorValue(srcCell.getErrorCellValue());
                    default -> {
                    }
                }
            }
        }

        // 5️⃣ 병합 복사
        for (CellRangeAddress region : mergedToCopy) {
            targetSheet.addMergedRegionUnsafe(new CellRangeAddress(
                region.getFirstRow() + rowOffset,
                region.getLastRow() + rowOffset,
                region.getFirstColumn(),
                region.getLastColumn()
            ));
        }
    }


    public static void copyColumnWidths(Sheet source, Sheet target) {
        Row row = source.getRow(0);
        if (row == null) {
            return;
        }

        for (int c = 0; c < row.getLastCellNum(); c++) {
            target.setColumnWidth(c, source.getColumnWidth(c));
            target.setColumnHidden(c, source.isColumnHidden(c));
        }
    }

    public static void copyCell(
        Cell src,
        Cell tgt,
        Workbook wb,
        Map<CellStyle, CellStyle> styleCache,
        Map<Font, Font> fontCache
    ) {
        // 값
        switch (src.getCellType()) {
            case STRING:
                tgt.setCellValue(src.getStringCellValue());
                break;
            case NUMERIC:
                tgt.setCellValue(src.getNumericCellValue());
                break;
            case BOOLEAN:
                tgt.setCellValue(src.getBooleanCellValue());
                break;
            case FORMULA:
                tgt.setCellFormula(src.getCellFormula());
                break;
            case ERROR:
                tgt.setCellErrorValue(src.getErrorCellValue());
                break;
            case BLANK:
            default:
                break;
        }

        // 스타일
        CellStyle srcStyle = src.getCellStyle();
        CellStyle tgtStyle = styleCache.get(srcStyle);

        if (tgtStyle == null) {
            tgtStyle = wb.createCellStyle();
            tgtStyle.cloneStyleFrom(srcStyle);

            // 폰트도 같이 복사
            Font srcFont = wb.getFontAt(srcStyle.getFontIndexAsInt());
            Font tgtFont = fontCache.computeIfAbsent(srcFont, f -> {
                Font nf = wb.createFont();
                nf.setBold(f.getBold());
                nf.setFontHeight(f.getFontHeight());
                nf.setFontName(f.getFontName());
                nf.setItalic(f.getItalic());
                nf.setStrikeout(f.getStrikeout());
                nf.setColor(f.getColor());
                nf.setUnderline(f.getUnderline());
                return nf;
            });

            tgtStyle.setFont(tgtFont);
            styleCache.put(srcStyle, tgtStyle);
        }

        tgt.setCellStyle(tgtStyle);
    }

    public static void copyMergedRegions(
        Sheet source,
        Sheet target,
        int startRow,
        int endRow,
        int rowOffset
    ) {
        for (int i = 0; i < source.getNumMergedRegions(); i++) {
            CellRangeAddress region = source.getMergedRegion(i);

            if (region.getFirstRow() >= startRow && region.getLastRow() <= endRow) {
                CellRangeAddress newRegion = new CellRangeAddress(
                    region.getFirstRow() + rowOffset,
                    region.getLastRow() + rowOffset,
                    region.getFirstColumn(),
                    region.getLastColumn()
                );
                target.addMergedRegion(newRegion);
            }
        }
    }


    public static Sheet createAndGetSheet(Workbook workbook, String name) {
        Sheet sheet = workbook.createSheet(name);
        int idx = workbook.getSheetIndex(sheet);
        return workbook.getSheetAt(idx);
    }

    /**
     * 특정 인덱스 시트의 특정 행을 다른 Sheet의 특정 행 위치에 n번 삽입
     */
    public static void insertRowCloneN(
        XSSFWorkbook workbook,
        int srcSheetIndex,
        int srcRowIndex,
        Sheet targetSheet,
        int targetStartRow,
        int n
    ) {
        XSSFSheet srcSheet = workbook.getSheetAt(srcSheetIndex);
        XSSFRow srcRow = srcSheet.getRow(srcRowIndex);
        if (srcRow == null || n <= 0) {
            return;
        }

        int lastRowNum = targetSheet.getLastRowNum();

        // 1️⃣ 행 밀기 (한 번만)
        if (lastRowNum >= targetStartRow) {
            targetSheet.shiftRows(
                targetStartRow,
                lastRowNum,
                n,
                true,
                false
            );
        }

        short firstCell = srcRow.getFirstCellNum();
        short lastCell = srcRow.getLastCellNum();

        // 2️⃣ 병합셀 미리 수집
        List<CellRangeAddress> mergedRegions = new ArrayList<>();
        for (int i = 0; i < srcSheet.getNumMergedRegions(); i++) {
            CellRangeAddress region = srcSheet.getMergedRegion(i);
            if (region.getFirstRow() == srcRowIndex &&
                region.getLastRow() == srcRowIndex) {
                mergedRegions.add(region);
            }
        }

        // 3️⃣ n번 복사
        for (int i = 0; i < n; i++) {

            int newRowNum = targetStartRow + i;
            Row targetRow = targetSheet.createRow(newRowNum);
            targetRow.setHeight(srcRow.getHeight());

            for (int c = firstCell; c < lastCell; c++) {
                Cell srcCell = srcRow.getCell(c);
                if (srcCell == null) {
                    continue;
                }

                Cell targetCell = targetRow.createCell(c);

                // 🔥 스타일 clone 제거 (핵심 최적화)
                targetCell.setCellStyle(srcCell.getCellStyle());

                switch (srcCell.getCellType()) {
                    case STRING -> targetCell.setCellValue(srcCell.getStringCellValue());
                    case NUMERIC -> targetCell.setCellValue(srcCell.getNumericCellValue());
                    case BOOLEAN -> targetCell.setCellValue(srcCell.getBooleanCellValue());
                    case FORMULA -> targetCell.setCellFormula(srcCell.getCellFormula());
                    case BLANK -> targetCell.setBlank();
                    default -> {
                    }
                }
            }

            // 4️⃣ 병합 복사
            int offset = newRowNum - srcRowIndex;
            for (CellRangeAddress region : mergedRegions) {
                targetSheet.addMergedRegion(new CellRangeAddress(
                    region.getFirstRow() + offset,
                    region.getLastRow() + offset,
                    region.getFirstColumn(),
                    region.getLastColumn()
                ));
            }
        }
    }

    /**
     * 특정 시트의 row 범위를 다른 시트의 특정 row 위치에 삽입 복사
     */
    public static void copyRowsBetweenSheets(
        XSSFWorkbook workbook,
        int srcSheetIndex,
        int targetSheetIndex,
        int srcStartRow,
        int srcEndRow,
        int targetStartRow
    ) {
        XSSFSheet srcSheet = workbook.getSheetAt(srcSheetIndex);
        XSSFSheet targetSheet = workbook.getSheetAt(targetSheetIndex);

        int copyRowCount = srcEndRow - srcStartRow + 1;

        // 1. 기존 행 아래로 밀기
        targetSheet.shiftRows(
            targetStartRow,
            targetSheet.getLastRowNum(),
            copyRowCount,
            true,
            false
        );

        // 스타일 캐시 (중복 생성 방지)
        Map<CellStyle, CellStyle> styleMap = new HashMap<>();

        // 2. Row 복사
        for (int i = 0; i < copyRowCount; i++) {
            XSSFRow srcRow = srcSheet.getRow(srcStartRow + i);
            XSSFRow targetRow = targetSheet.createRow(targetStartRow + i);

            if (srcRow == null) {
                continue;
            }

            // 행 높이 복사
            targetRow.setHeight(srcRow.getHeight());

            for (int c = srcRow.getFirstCellNum(); c < srcRow.getLastCellNum(); c++) {
                XSSFCell srcCell = srcRow.getCell(c);
                if (srcCell == null) {
                    continue;
                }

                XSSFCell targetCell = targetRow.createCell(c);

                // 스타일 복사
                CellStyle srcStyle = srcCell.getCellStyle();
                CellStyle targetStyle = styleMap.get(srcStyle);
                if (targetStyle == null) {
                    targetStyle = workbook.createCellStyle();
                    targetStyle.cloneStyleFrom(srcStyle);
                    styleMap.put(srcStyle, targetStyle);
                }
                targetCell.setCellStyle(targetStyle);

                // 값 복사 (형태 위주지만 값도 같이)
                switch (srcCell.getCellType()) {
                    case STRING -> targetCell.setCellValue(srcCell.getStringCellValue());
                    case NUMERIC -> targetCell.setCellValue(srcCell.getNumericCellValue());
                    case BOOLEAN -> targetCell.setCellValue(srcCell.getBooleanCellValue());
                    case FORMULA -> targetCell.setCellFormula(srcCell.getCellFormula());
                    case BLANK -> targetCell.setBlank();
                    default -> {
                    }
                }
            }
        }

        // 3. 병합 셀 복사
        for (int i = 0; i < srcSheet.getNumMergedRegions(); i++) {
            CellRangeAddress region = srcSheet.getMergedRegion(i);

            if (region.getFirstRow() >= srcStartRow && region.getLastRow() <= srcEndRow) {
                int rowOffset = targetStartRow - srcStartRow;

                CellRangeAddress newRegion = new CellRangeAddress(
                    region.getFirstRow() + rowOffset,
                    region.getLastRow() + rowOffset,
                    region.getFirstColumn(),
                    region.getLastColumn()
                );
                targetSheet.addMergedRegion(newRegion);
            }
        }

        // 4. 컬럼 너비 복사 (한 번만)
        XSSFRow srcFirstRow = srcSheet.getRow(srcStartRow);
        if (srcFirstRow != null) {
            for (int c = srcFirstRow.getFirstCellNum(); c < srcFirstRow.getLastCellNum(); c++) {
                targetSheet.setColumnWidth(c, srcSheet.getColumnWidth(c));
            }
        }
    }

    // row , cell 모두 null 인 경우를 대비해 Cell 조회
    public static Cell getNullableCell(Sheet sheet, int row, int col) {
        Row sheetRow = sheet.getRow(row) == null ? sheet.createRow(row) : sheet.getRow(row);

        return sheetRow.getCell(col, Row.MissingCellPolicy.CREATE_NULL_AS_BLANK);
    }

    /**
     * @param sheet        sheet
     * @param row          행 실제 번호 (1~)
     * @param col          열 알파벳 (ex, A)
     * @param value        입력값
     * @param defaultValue 입력할 데이터(value)가 없을 경우, 입력될 값
     */
    public static void setCellData(Sheet sheet, int row, String col, String value,
        String defaultValue) {
        Cell cell = getNullableCell(sheet, row - 1, getColumnIndex(col));
        // 기존 스타일을 그대로 유지하고 값만 변경
        cell.setCellValue(
            value == null || value.isEmpty() ? defaultValue : value
        );
    }

    public static void setCellData(Sheet sheet, int row, int col, String value,
        String defaultValue) {
        Cell cell = getNullableCell(sheet, row - 1, col);
        // 기존 스타일을 그대로 유지하고 값만 변경
        cell.setCellValue(
            value == null || value.isEmpty() ? defaultValue : value
        );
    }

    /**
     * 시트의 지정된 2차원 범위를 셀 병합
     *
     * @param sheet    대상 시트
     * @param rowStart 시작 행 (1-based)
     * @param rowEnd   종료 행 (1-based)
     * @param colStart 시작 열 (A ~)
     * @param colEnd   종료 열 (B ~)
     */
    public static void mergeCell(
        Sheet sheet,
        int rowStart,
        int rowEnd,
        String colStart,
        String colEnd
    ) {
        if (sheet == null) {
            return;
        }

        // 단일 셀 병합 방지
        if (rowStart == rowEnd && Objects.equals(colStart, colEnd)) {
            return;
        }

        CellRangeAddress range =
            new CellRangeAddress(rowStart - 1, rowEnd - 1, getColumnIndex(colStart),
                getColumnIndex(colEnd));

        sheet.addMergedRegion(range);

        // 병합된 셀에 대해 가운데 정렬 적용
        // 첫 셀에 스타일 적용 (병합영역의 left-top cell)
        Row targetRow = sheet.getRow(rowStart - 1);
        if (targetRow == null) {
            targetRow = sheet.createRow(rowStart - 1);
        }
        Cell targetCell = targetRow.getCell(getColumnIndex(colStart));
        if (targetCell == null) {
            targetCell = targetRow.createCell(getColumnIndex(colStart));
        }

        // 기존 스타일 복사 + 가운데 정렬 스타일 캐시 재사용
        Workbook wb = sheet.getWorkbook();
        targetCell.setCellStyle(
            getOrCreateStyleVariant(wb, targetCell.getCellStyle(), STYLE_VARIANT_CENTER));
    }

    /**
     * Row 전체에 "위쪽 굵은 테두리" 적용
     *
     * @param row 대상 Row (null 불가)
     */
    public static void applyThickTopBorder(Row row) {
        if (row == null) {
            throw new IllegalArgumentException("row is null");
        }

        Sheet sheet = row.getSheet();
        int rowIndex = row.getRowNum();

        short firstCol = row.getFirstCellNum();
        short lastCol = row.getLastCellNum(); // exclusive

        if (firstCol < 0 || lastCol < 0) {
            return; // 셀이 하나도 없는 row
        }

        for (int c = firstCol; c < lastCol; c++) {
            if (row.getCell(c) == null) {
                row.createCell(c);
            }
        }

        // 병합 셀 보정 (RegionUtil 없으면 병합 영역 테두리 안 보이는 경우 있음)
        CellRangeAddress range =
            new CellRangeAddress(rowIndex, rowIndex, firstCol, lastCol - 1);
        RegionUtil.setBorderTop(BorderStyle.THICK, range, sheet);
    }

    /**
     * 엑셀 UI에 보이는 열 너비 값(예: 12.71)을 POI setColumnWidth에 바로 쓸 수 있는 값으로 변환
     */
    public static int excelWidthToPoiWidth(double excelWidth) {
        return (int) Math.round(excelWidth * 256);
    }

    public static void setColumnWidth(Sheet sheet, int index, double excelWidth) {
        sheet.setColumnWidth(index, excelWidthToPoiWidth(excelWidth));
    }

    public static void alignColumnCenter(Sheet sheet, int colIndex) {
        Workbook wb = sheet.getWorkbook();

        for (int r = sheet.getFirstRowNum(); r <= sheet.getLastRowNum(); r++) {
            Row row = sheet.getRow(r);
            if (row == null) {
                continue;
            }

            Cell cell = row.getCell(colIndex);
            if (cell == null) {
                continue;
            }

            cell.setCellStyle(
                getOrCreateStyleVariant(wb, cell.getCellStyle(), STYLE_VARIANT_CENTER));
        }
    }


    public static void setCellBold(Sheet sheet, Row row, int colIndex) {
        Workbook wb = sheet.getWorkbook();

        Cell cell = row.getCell(colIndex);
        if (cell == null) {
            cell = row.createCell(colIndex);
        }

        cell.setCellStyle(getOrCreateStyleVariant(wb, cell.getCellStyle(), STYLE_VARIANT_BOLD));
    }


    public static void setRowBold(Row row) {
        if (row == null) {
            return;
        }

        Workbook wb = row.getSheet().getWorkbook();

        short lastCellNum = row.getLastCellNum();
        if (lastCellNum < 0) {
            return;
        }

        for (int c = 0; c < lastCellNum; c++) {
            Cell cell = row.getCell(c);
            if (cell == null) {
                continue;
            }

            cell.setCellStyle(
                getOrCreateStyleVariant(wb, cell.getCellStyle(), STYLE_VARIANT_BOLD_CENTER));
        }
    }

    /**
     * 모든 시트를 가로 1페이지에 맞추고, 세로는 자동(필요한 만큼 페이지 증가)으로 설정 자동 페이지 나누기 비활성화 자동 페이지 나누기 비활성화 인쇄 사이즈 A4로
     */
    public static void setBaseSetting(Workbook workbook) {
        for (int i = 0; i < workbook.getNumberOfSheets(); i++) {
            Sheet sheet = workbook.getSheetAt(i);

            sheet.setFitToPage(true);

            PrintSetup printSetup = sheet.getPrintSetup();
            printSetup.setFitWidth((short) 1);
            printSetup.setFitHeight((short) 0);

            // 자동 페이지 나누기 비활성화
            sheet.setAutobreaks(false);

            // 인쇄 기본 사이즈 A4로
            printSetup.setPaperSize(PrintSetup.A4_PAPERSIZE);
        }
    }

    public static void insertPageBreakAboveRow(Sheet sheet, int rowIndex) {
        sheet.setRowBreak(rowIndex);
    }

    public static void setRowHeightInPoints(
        Sheet sheet,
        int startRow,
        int endRow,
        float heightInPoints
    ) {
        for (int rowNum = startRow; rowNum <= endRow; rowNum++) {
            Row row = sheet.getRow(rowNum);

            if (row == null) {
                row = sheet.createRow(rowNum);
            }

            row.setHeightInPoints(heightInPoints);
        }
    }
}
