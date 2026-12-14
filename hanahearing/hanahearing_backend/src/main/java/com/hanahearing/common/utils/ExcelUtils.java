package com.hanahearing.common.utils;

import com.hanahearing.exception.ExcelException;
import com.hanahearing.exception.enums.ExceptionCode;
import lombok.Getter;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFCellStyle;
import org.apache.poi.xssf.usermodel.XSSFColor;

import java.text.SimpleDateFormat;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.sql.Timestamp;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpStatus;
import java.nio.charset.StandardCharsets;

public class ExcelUtils {
    private static final SimpleDateFormat DATE_FORMAT = new SimpleDateFormat("yyyy-MM-dd");

    // NOTE : 엑셀 데이터 안전하게 삽입
    public static void setCellDataValueSafely(Cell cell, Object value) {
        if (value == null) {
            cell.setCellValue("");
        } else if (value instanceof String) {
            cell.setCellValue((String) value);
        } else if (value instanceof Double) {
            cell.setCellValue((Double) value);
        } else if (value instanceof Boolean) {
            cell.setCellValue((Boolean) value);
        } else if (value instanceof java.util.Date) {
            cell.setCellValue((java.util.Date) value);
        } else {
            cell.setCellValue(value.toString());
        }
    }

    // NOTE : 엑셀 데이터 String 자료형으로 가져오기
    public static String getCellValueAsString(Cell cell) {
        if (cell == null) {
            return "";
        }

        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue().trim();
            case NUMERIC:
                if (DateUtil.isCellDateFormatted(cell)) {
                    return DATE_FORMAT.format(cell.getDateCellValue());
                } else {
                    double numericValue = cell.getNumericCellValue();
                    if (numericValue == (long) numericValue) {
                        return String.valueOf((long) numericValue);
                    } else {
                        return String.valueOf(numericValue);
                    }
                }
            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());
            case FORMULA:
                return cell.getCellFormula();
            case ERROR:
                return "";
            case BLANK:
            default:
                return "";
        }
    }

    // NOTE : 엑셀 데이터 double 자료형으로 가져오기
    public static double getCellValueAsDouble(Cell cell) {
        if (cell == null) {
            return 0.0;
        }

        switch (cell.getCellType()) {
            case NUMERIC:
                if (DateUtil.isCellDateFormatted(cell)) {
                    throw new ExcelException(ExceptionCode.READ_EXCEL_FAILED, "숫자가 아닌 날짜 형식의 데이터입니다.");
                }
                return cell.getNumericCellValue();
            case STRING:
                try {
                    return Double.parseDouble(cell.getStringCellValue().trim());
                } catch (NumberFormatException e) {
                    throw new ExcelException(ExceptionCode.READ_EXCEL_FAILED, "숫자의 형태가 아닌 형식의 데이터이므로 STRING타입 데이터를 읽는데 실패했습니다.");
                }
            case BOOLEAN:
                throw new ExcelException(ExceptionCode.READ_EXCEL_FAILED, "데이터의 타입이 BOOLEAN이므로 숫자가 아닌 형식의 데이터입니다.");
            case FORMULA:
                return cell.getNumericCellValue();
            case BLANK:
                throw new ExcelException(ExceptionCode.READ_EXCEL_FAILED, "데이터타입이 BLANK이므로 숫자가 아닌 형식의 데이터입니다.");
            case ERROR:
                throw new ExcelException(ExceptionCode.READ_EXCEL_FAILED, "데이터 타입이 ERROR이므로 숫자가 아닌 형식의 데이터 입니다.");
            default:
                throw new ExcelException(ExceptionCode.READ_EXCEL_FAILED, "데이터 타입이 그 이외 이므로 숫자가 아닌 형식의 데이터 입니다.");
        }
    }

    // NOTE : ROW가 비어있는 지 확인
    public static boolean isRowEmpty(Row row) {
        for (int j = 0; j < row.getLastCellNum(); j++) {
            Cell cell = row.getCell(j);
            if (cell != null && cell.getCellType() != CellType.BLANK) {
                return false;
            }
        }
        return true;
    }

    public static void toHeaderStyle(CellStyle headerStyle, Font headerFont) {
        headerFont.setBold(true);
        headerFont.setFontName("맑은 고딕");
        headerFont.setFontHeightInPoints((short) 11);
        headerStyle.setFont(headerFont);
        headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        XSSFColor lightSkyBlue = new XSSFColor(new byte[]{(byte) 218, (byte) 233, (byte) 248}, null);
        ((XSSFCellStyle) headerStyle).setFillForegroundColor(lightSkyBlue);
        headerStyle.setAlignment(HorizontalAlignment.CENTER);
        headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        headerStyle.setBorderTop(BorderStyle.THIN);
        headerStyle.setBorderBottom(BorderStyle.THIN);
        headerStyle.setBorderLeft(BorderStyle.THIN);
        headerStyle.setBorderRight(BorderStyle.THIN);
    }

    public static void toHeaderStyle(CellStyle headerStyle, Font headerFont, XSSFColor headerColor) {
        headerFont.setBold(true);
        headerFont.setFontName("맑은 고딕");
        headerFont.setFontHeightInPoints((short) 11);
        headerStyle.setFont(headerFont);
        headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        ((XSSFCellStyle) headerStyle).setFillForegroundColor(headerColor);
        headerStyle.setAlignment(HorizontalAlignment.CENTER);
        headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        headerStyle.setBorderTop(BorderStyle.THIN);
        headerStyle.setBorderBottom(BorderStyle.THIN);
        headerStyle.setBorderLeft(BorderStyle.THIN);
        headerStyle.setBorderRight(BorderStyle.THIN);
    }

    public static void toDefaultStyle(CellStyle defaultStyle, Font defaultFont) {
        defaultFont.setFontHeightInPoints((short) 10);
        defaultFont.setFontName("맑은 고딕");
        defaultStyle.setFont(defaultFont);
        defaultStyle.setAlignment(HorizontalAlignment.CENTER);
        defaultStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        defaultStyle.setBorderTop(BorderStyle.THIN);
        defaultStyle.setBorderBottom(BorderStyle.THIN);
        defaultStyle.setBorderLeft(BorderStyle.THIN);
        defaultStyle.setBorderRight(BorderStyle.THIN);
    }

    public static void toDefaultStyle(CellStyle defaultStyle, Font defaultFont, XSSFColor defaultColor) {
        defaultFont.setFontHeightInPoints((short) 10);
        defaultFont.setFontName("맑은 고딕");
        defaultStyle.setFont(defaultFont);
        defaultStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        ((XSSFCellStyle) defaultStyle).setFillForegroundColor(defaultColor);
        defaultStyle.setAlignment(HorizontalAlignment.CENTER);
        defaultStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        defaultStyle.setBorderTop(BorderStyle.THIN);
        defaultStyle.setBorderBottom(BorderStyle.THIN);
        defaultStyle.setBorderLeft(BorderStyle.THIN);
        defaultStyle.setBorderRight(BorderStyle.THIN);
    }
    
    // ==================== Excel Builder 공통화 코드 ====================
    
    /**
     * Excel Builder를 생성합니다.
     * 
     * 【사용 방법】
     * 1. ExcelBuilder 생성: ExcelUtils.createExcelBuilder("시트명")
     * 2. 헤더 생성: builder.createHeaders(String[] headers)
     * 3. 데이터 추가: builder.addDataRow(Object[] data) - 반복 호출
     * 4. 열 너비 조정: builder.autoSizeColumns() - 선택적
     * 5. 빌드: builder.build() → byte[]
     * 
     * 【사용 예시】
     * <pre>
     * ExcelBuilder builder = ExcelUtils.createExcelBuilder("고객목록");
     * builder.createHeaders(new String[]{"이름", "나이", "이메일"});
     * builder.addDataRow(new Object[]{"홍길동", 30, "hong@example.com"});
     * builder.addDataRow(new Object[]{"김철수", 25, "kim@example.com"});
     * byte[] excel = builder.autoSizeColumns().build();
     * </pre>
     * 
     * @param sheetName 시트 이름
     * @return ExcelBuilder 인스턴스
     */
    public static ExcelBuilder createExcelBuilder(String sheetName) {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet(sheetName);
        Map<String, CellStyle> styles = createStandardStyles(workbook);
        return new ExcelBuilder(workbook, sheet, styles);
    }
    
    /**
     * 표준 스타일 맵을 생성합니다.
     * @param workbook 워크북
     * @return 스타일 맵 (header, data, date, number)
     */
    public static Map<String, CellStyle> createStandardStyles(Workbook workbook) {
        Map<String, CellStyle> styles = new HashMap<>();
        
        // 헤더 스타일
        CellStyle headerStyle = workbook.createCellStyle();
        Font headerFont = workbook.createFont();
        toHeaderStyle(headerStyle, headerFont);
        styles.put("header", headerStyle);
        
        // 데이터 스타일
        CellStyle dataStyle = workbook.createCellStyle();
        Font dataFont = workbook.createFont();
        toDefaultStyle(dataStyle, dataFont);
        styles.put("data", dataStyle);
        
        // 날짜 스타일
        CellStyle dateStyle = workbook.createCellStyle();
        dateStyle.cloneStyleFrom(dataStyle);
        CreationHelper createHelper = workbook.getCreationHelper();
        dateStyle.setDataFormat(createHelper.createDataFormat().getFormat("yyyy-MM-dd"));
        styles.put("date", dateStyle);
        
        // 날짜시간 스타일
        CellStyle dateTimeStyle = workbook.createCellStyle();
        dateTimeStyle.cloneStyleFrom(dataStyle);
        dateTimeStyle.setDataFormat(createHelper.createDataFormat().getFormat("yyyy-MM-dd HH:mm:ss"));
        styles.put("datetime", dateTimeStyle);
        
        // 숫자 스타일 (천단위 구분)
        CellStyle numberStyle = workbook.createCellStyle();
        numberStyle.cloneStyleFrom(dataStyle);
        numberStyle.setDataFormat(workbook.createDataFormat().getFormat("#,##0"));
        styles.put("number", numberStyle);
        
        return styles;
    }
    
    /**
     * 헤더 행을 생성합니다.
     * @param sheet 시트
     * @param headers 헤더 배열
     * @param headerStyle 헤더 스타일
     */
    public static void createHeaderRow(Sheet sheet, String[] headers, CellStyle headerStyle) {
        Row headerRow = sheet.createRow(0);
        for (int i = 0; i < headers.length; i++) {
            Cell cell = headerRow.createCell(i);
            cell.setCellValue(headers[i]);
            cell.setCellStyle(headerStyle);
        }
    }
    
    /**
     * 자동 열 너비 조정 (최소 너비 보장)
     * @param sheet 시트
     * @param minWidth 최소 너비
     */
    public static void autoSizeColumnsWithMinWidth(Sheet sheet, int minWidth) {
        Row headerRow = sheet.getRow(0);
        if (headerRow != null) {
            int numberOfColumns = headerRow.getLastCellNum();
            for (int i = 0; i < numberOfColumns; i++) {
                sheet.autoSizeColumn(i);
                int width = sheet.getColumnWidth(i);
                if (width < minWidth) {
                    sheet.setColumnWidth(i, minWidth);
                }
            }
        }
    }
    
    /**
     * 날짜/시간 값을 셀에 설정합니다.
     * @param cell 셀
     * @param dateValue 날짜 값 (LocalDate, LocalDateTime, java.util.Date 등)
     * @param dateStyle 날짜 스타일
     */
    public static void setCellDateTimeValue(Cell cell, Object dateValue, CellStyle dateStyle) {
        if (dateValue == null) {
            cell.setCellValue("");
        } else if (dateValue instanceof LocalDateTime) {
            LocalDateTime dateTime = (LocalDateTime) dateValue;
            // 초 단위 소수점 내림 처리 (나노초 제거)
            dateTime = dateTime.withNano(0);
            cell.setCellValue(Timestamp.valueOf(dateTime));
            cell.setCellStyle(dateStyle);
        } else if (dateValue instanceof LocalDate) {
            cell.setCellValue(java.sql.Date.valueOf((LocalDate) dateValue));
            cell.setCellStyle(dateStyle);
        } else if (dateValue instanceof java.util.Date) {
            cell.setCellValue((java.util.Date) dateValue);
            cell.setCellStyle(dateStyle);
        } else {
            cell.setCellValue(dateValue.toString());
            cell.setCellStyle(dateStyle);
        }
    }
    
    /**
     * 워크북을 byte 배열로 변환합니다.
     * @param workbook 워크북
     * @return byte 배열
     * @throws IOException IO 예외
     */
    public static byte[] workbookToByteArray(Workbook workbook) throws IOException {
        try (ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            workbook.write(outputStream);
            return outputStream.toByteArray();
        }
    }
    
    /**
     * Excel Builder 클래스
     * 
     * 【설명】
     * 엑셀 파일 생성을 위한 빌더 패턴 구현체입니다.
     * 메서드 체이닝을 통해 간편하게 엑셀을 생성할 수 있습니다.
     * 
     * 【주요 기능】
     * - 헤더 생성 (자동 스타일 적용)
     * - 데이터 행 추가 (타입별 자동 스타일 적용)
     * - 날짜/시간 자동 포맷팅
     * - 숫자 천단위 구분 표시
     * - 열 너비 자동 조정
     * 
     * 【사용 순서】
     * 1. createExcelBuilder() 호출로 인스턴스 생성
     * 2. createHeaders() 호출로 헤더 설정
     * 3. addDataRow() 반복 호출로 데이터 추가
     * 4. autoSizeColumns() 호출로 열 너비 조정 (선택)
     * 5. build() 호출로 byte[] 생성
     * 
     * 【커스터마이징】
     * - getWorkbook(): 추가 작업이 필요한 경우 Workbook 직접 접근
     * - getSheet(): Sheet 직접 접근
     * - getStyles(): 스타일 맵 접근 및 수정
     */
    @Getter
    public static class ExcelBuilder {
        /**
         * -- GETTER --
         *  워크북을 반환합니다 (추가 작업이 필요한 경우).
         *
         * @return 워크북
         */
        private final Workbook workbook;
        /**
         * -- GETTER --
         *  시트를 반환합니다 (추가 작업이 필요한 경우).
         *
         * @return 시트
         */
        private final Sheet sheet;
        /**
         * -- GETTER --
         *  스타일 맵을 반환합니다.
         *
         * @return 스타일 맵
         */
        private final Map<String, CellStyle> styles;
        private int currentRow = 0;

        public ExcelBuilder(Workbook workbook, Sheet sheet, Map<String, CellStyle> styles) {
            this.workbook = workbook;
            this.sheet = sheet;
            this.styles = styles;
        }

        /**
         * 헤더를 생성합니다.
         * @param headers 헤더 배열
         * @return this (메서드 체이닝)
         */
        public ExcelBuilder createHeaders(String[] headers) {
            createHeaderRow(sheet, headers, styles.get("header"));
            currentRow = 1;
            return this;
        }

        /**
         * 데이터 행을 추가합니다.
         * @param data 데이터 배열
         * @return this (메서드 체이닝)
         */
        public ExcelBuilder addDataRow(Object[] data) {
            Row row = sheet.createRow(currentRow++);

            for (int i = 0; i < data.length; i++) {
                Cell cell = row.createCell(i);
                Object value = data[i];

                if (value == null) {
                    cell.setCellValue("");
                    cell.setCellStyle(styles.get("data"));
                } else if (value instanceof Number) {
                    cell.setCellValue(((Number) value).doubleValue());
                    cell.setCellStyle(styles.get("number"));
                } else if (value instanceof LocalDateTime) {
                    setCellDateTimeValue(cell, value, styles.get("datetime"));
                } else if (value instanceof LocalDate) {
                    setCellDateTimeValue(cell, value, styles.get("date"));
                } else if (value instanceof java.util.Date) {
                    setCellDateTimeValue(cell, value, styles.get("date"));
                } else if (value instanceof Boolean) {
                    cell.setCellValue((Boolean) value);
                    cell.setCellStyle(styles.get("data"));
                } else {
                    cell.setCellValue(value.toString());
                    cell.setCellStyle(styles.get("data"));
                }
            }

            return this;
        }

        /**
         * 여러 데이터 행을 한번에 추가합니다.
         * @param dataRows 데이터 행 배열
         * @return this (메서드 체이닝)
         */
        public ExcelBuilder addDataRows(Object[][] dataRows) {
            for (Object[] row : dataRows) {
                addDataRow(row);
            }
            return this;
        }

        /**
         * 열 너비를 자동 조정합니다.
         * @return this (메서드 체이닝)
         */
        public ExcelBuilder autoSizeColumns() {
            autoSizeColumnsWithMinWidth(sheet, 3000);
            return this;
        }

        /**
         * 열 너비를 자동 조정합니다 (최소 너비 지정).
         * @param minWidth 최소 너비
         * @return this (메서드 체이닝)
         */
        public ExcelBuilder autoSizeColumns(int minWidth) {
            autoSizeColumnsWithMinWidth(sheet, minWidth);
            return this;
        }

        /**
         * Excel 파일을 byte 배열로 빌드합니다.
         * @return byte 배열
         * @throws IOException IO 예외
         */
        public byte[] build() throws IOException {
            try {
                return workbookToByteArray(workbook);
            } finally {
                workbook.close();
            }
        }

    }
    
    // ==================== Excel Response 헬퍼 메서드 ====================
    
    /**
     * Excel 다운로드를 위한 ResponseEntity를 생성합니다.
     * 
     * 【설명】
     * 엑셀 파일 다운로드를 위한 HTTP Response를 생성합니다.
     * 한글 파일명을 포함한 UTF-8 인코딩을 자동으로 처리합니다.
     * 
     * 【사용 예시】
     * <pre>
     * // Service에서 엑셀 생성
     * byte[] excel = excelService.generateExcel();
     * 
     * // Controller에서 Response 반환
     * String fileName = ExcelUtils.generateExcelFileName("주문목록");
     * return ExcelUtils.createExcelResponse(excel, fileName);
     * </pre>
     * 
     * @param excel 엑셀 바이트 배열
     * @param fileName 파일명 (한글 지원, 확장자 포함)
     * @return ResponseEntity<byte[]> - 다운로드 가능한 Response
     */
    public static ResponseEntity<byte[]> createExcelResponse(byte[] excel, String fileName) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentDisposition(ContentDisposition.builder("attachment")
                .filename(fileName, StandardCharsets.UTF_8)
                .build());
        headers.setContentType(MediaType.APPLICATION_OCTET_STREAM);
        return new ResponseEntity<>(excel, headers, HttpStatus.OK);
    }
    
    /**
     * 오늘 날짜를 포함한 Excel 파일명을 생성합니다.
     * @param prefix 파일명 접두사 (예: "주문목록", "고객목록")
     * @return 파일명 (예: "주문목록_2025-01-08.xlsx")
     */
    public static String generateExcelFileName(String prefix) {
        String today = new SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());
        return prefix + "_" + today + ".xlsx";
    }
    
    // ==================== 커스텀 색상 지원 ====================
    
    /**
     * 커스텀 색상을 가진 헤더 스타일을 생성합니다.
     * 
     * 【설명】
     * RGB 값을 사용하여 원하는 색상의 헤더 스타일을 생성합니다.
     * 기본 헤더 스타일에 커스텀 배경색을 적용합니다.
     * 
     * 【사용 예시】
     * <pre>
     * // 연한 살구색 헤더 생성 (RGB: 251, 226, 213)
     * ExcelBuilder builder = ExcelUtils.createExcelBuilder("고객목록");
     * CellStyle customHeader = ExcelUtils.createCustomColorHeaderStyle(
     *     builder.getWorkbook(), 251, 226, 213
     * );
     * builder.getStyles().put("header", customHeader);
     * 
     * // 회사 브랜드 색상 적용 예시
     * // 파란색 계열 (RGB: 70, 130, 180)
     * CellStyle brandHeader = ExcelUtils.createCustomColorHeaderStyle(
     *     builder.getWorkbook(), 70, 130, 180
     * );
     * </pre>
     * 
     * 【색상 예시】
     * - 연한 파랑: (218, 233, 248)
     * - 연한 초록: (226, 239, 218)
     * - 연한 노랑: (255, 242, 204)
     * - 연한 회색: (242, 242, 242)
     * - 연한 보라: (232, 218, 239)
     * 
     * @param workbook 워크북
     * @param red RGB 빨강 값 (0-255)
     * @param green RGB 초록 값 (0-255)
     * @param blue RGB 파랑 값 (0-255)
     * @return 커스텀 색상이 적용된 헤더 스타일
     */
    public static CellStyle createCustomColorHeaderStyle(Workbook workbook, int red, int green, int blue) {
        CellStyle headerStyle = workbook.createCellStyle();
        Font headerFont = workbook.createFont();
        
        headerFont.setBold(true);
        headerFont.setFontName("맑은 고딕");
        headerFont.setFontHeightInPoints((short) 11);
        headerStyle.setFont(headerFont);
        
        // 커스텀 색상 설정
        if (workbook instanceof XSSFWorkbook) {
            XSSFColor customColor = new XSSFColor(new byte[]{(byte) red, (byte) green, (byte) blue}, null);
            ((XSSFCellStyle) headerStyle).setFillForegroundColor(customColor);
        } else {
            // HSSF의 경우 기본 색상 사용
            headerStyle.setFillForegroundColor(IndexedColors.LIGHT_BLUE.getIndex());
        }
        
        headerStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);
        headerStyle.setAlignment(HorizontalAlignment.CENTER);
        headerStyle.setVerticalAlignment(VerticalAlignment.CENTER);
        headerStyle.setBorderTop(BorderStyle.THIN);
        headerStyle.setBorderBottom(BorderStyle.THIN);
        headerStyle.setBorderLeft(BorderStyle.THIN);
        headerStyle.setBorderRight(BorderStyle.THIN);
        
        return headerStyle;
    }
    
    // ==================== Multi-Sheet Builder ====================
    
    /**
     * 여러 시트를 관리하는 Excel Builder
     * 
     * 【설명】
     * 하나의 엑셀 파일에 여러 시트를 생성하고 관리하는 빌더입니다.
     * 각 시트별로 독립적인 헤더와 데이터를 관리할 수 있습니다.
     * 
     * 【사용 순서】
     * 1. new MultiSheetExcelBuilder() 로 인스턴스 생성
     * 2. addSheet("시트명") 로 시트 추가 (반복 가능)
     * 3. createHeaders("시트명", headers) 로 각 시트의 헤더 설정
     * 4. addDataRow("시트명", rowIndex, data) 로 데이터 추가
     * 5. autoSizeColumns("시트명") 또는 autoSizeAllColumns() 로 열 너비 조정
     * 6. build() 로 byte[] 생성
     * 
     * 【사용 예시】
     * <pre>
     * MultiSheetExcelBuilder builder = new ExcelUtils.MultiSheetExcelBuilder();
     * 
     * // 첫 번째 시트
     * builder.addSheet("고객정보")
     *        .createHeaders("고객정보", new String[]{"이름", "나이", "이메일"})
     *        .addDataRow("고객정보", 1, new Object[]{"홍길동", 30, "hong@example.com"})
     *        .addDataRow("고객정보", 2, new Object[]{"김철수", 25, "kim@example.com"});
     * 
     * // 두 번째 시트
     * builder.addSheet("주문내역")
     *        .createHeaders("주문내역", new String[]{"주문번호", "상품명", "금액"})
     *        .addDataRow("주문내역", 1, new Object[]{"ORD001", "노트북", 1500000})
     *        .addDataRow("주문내역", 2, new Object[]{"ORD002", "마우스", 30000});
     * 
     * // 모든 시트 열 너비 조정 후 빌드
     * byte[] excel = builder.autoSizeAllColumns().build();
     * </pre>
     * 
     * 【주의사항】
     * - 시트명은 중복될 수 없습니다
     * - addDataRow의 rowIndex는 헤더를 제외한 데이터 행 번호입니다 (1부터 시작)
     * - 존재하지 않는 시트명 사용 시 IllegalArgumentException 발생
     */
    public static class MultiSheetExcelBuilder {
        private final Workbook workbook;
        private final Map<String, Sheet> sheets;
        private final Map<String, CellStyle> globalStyles;
        private final Map<String, Map<String, CellStyle>> sheetStyles;
        
        public MultiSheetExcelBuilder() {
            this.workbook = new XSSFWorkbook();
            this.sheets = new HashMap<>();
            this.globalStyles = createStandardStyles(workbook);
            this.sheetStyles = new HashMap<>();
        }
        
        /**
         * 새로운 시트를 추가합니다.
         * @param sheetName 시트 이름
         * @return this (메서드 체이닝)
         */
        public MultiSheetExcelBuilder addSheet(String sheetName) {
            Sheet sheet = workbook.createSheet(sheetName);
            sheets.put(sheetName, sheet);
            sheetStyles.put(sheetName, new HashMap<>(globalStyles));
            return this;
        }
        
        /**
         * 특정 시트에 헤더를 생성합니다.
         * @param sheetName 시트 이름
         * @param headers 헤더 배열
         * @return this (메서드 체이닝)
         */
        public MultiSheetExcelBuilder createHeaders(String sheetName, String[] headers) {
            Sheet sheet = sheets.get(sheetName);
            if (sheet == null) {
                throw new IllegalArgumentException("시트를 찾을 수 없습니다: " + sheetName);
            }
            
            Map<String, CellStyle> styles = sheetStyles.get(sheetName);
            createHeaderRow(sheet, headers, styles.get("header"));
            return this;
        }
        
        /**
         * 특정 시트에 데이터 행을 추가합니다.
         * @param sheetName 시트 이름
         * @param rowIndex 행 인덱스
         * @param data 데이터 배열
         * @return this (메서드 체이닝)
         */
        public MultiSheetExcelBuilder addDataRow(String sheetName, int rowIndex, Object[] data) {
            Sheet sheet = sheets.get(sheetName);
            if (sheet == null) {
                throw new IllegalArgumentException("시트를 찾을 수 없습니다: " + sheetName);
            }
            
            Row row = sheet.createRow(rowIndex);
            Map<String, CellStyle> styles = sheetStyles.get(sheetName);
            
            for (int i = 0; i < data.length; i++) {
                Cell cell = row.createCell(i);
                Object value = data[i];
                
                if (value == null) {
                    cell.setCellValue("");
                    cell.setCellStyle(styles.get("data"));
                } else if (value instanceof Number) {
                    cell.setCellValue(((Number) value).doubleValue());
                    cell.setCellStyle(styles.get("number"));
                } else if (value instanceof LocalDateTime) {
                    setCellDateTimeValue(cell, value, styles.get("datetime"));
                } else if (value instanceof LocalDate) {
                    setCellDateTimeValue(cell, value, styles.get("date"));
                } else if (value instanceof java.util.Date) {
                    setCellDateTimeValue(cell, value, styles.get("date"));
                } else {
                    cell.setCellValue(value.toString());
                    cell.setCellStyle(styles.get("data"));
                }
            }
            
            return this;
        }
        
        /**
         * 특정 시트의 열 너비를 자동 조정합니다.
         * @param sheetName 시트 이름
         * @return this (메서드 체이닝)
         */
        public MultiSheetExcelBuilder autoSizeColumns(String sheetName) {
            Sheet sheet = sheets.get(sheetName);
            if (sheet != null) {
                autoSizeColumnsWithMinWidth(sheet, 3000);
            }
            return this;
        }
        
        /**
         * 모든 시트의 열 너비를 자동 조정합니다.
         * @return this (메서드 체이닝)
         */
        public MultiSheetExcelBuilder autoSizeAllColumns() {
            for (Sheet sheet : sheets.values()) {
                autoSizeColumnsWithMinWidth(sheet, 3000);
            }
            return this;
        }
        
        /**
         * Excel 파일을 byte 배열로 빌드합니다.
         * @return byte 배열
         * @throws IOException IO 예외
         */
        public byte[] build() throws IOException {
            try {
                return workbookToByteArray(workbook);
            } finally {
                workbook.close();
            }
        }
        
        /**
         * 특정 시트를 반환합니다.
         * @param sheetName 시트 이름
         * @return 시트
         */
        public Sheet getSheet(String sheetName) {
            return sheets.get(sheetName);
        }
    }
}
