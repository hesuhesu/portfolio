package com.hanahearing.product;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import java.io.IOException;
import java.io.InputStream;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Excel 파일 중복 데이터 분석기
 * 
 * @description 테이블 제약사항에 걸릴 수 있는 중복 데이터를 분석합니다.
 * @since 2025-08-29
 * 
 * 분석 내용:
 * 1. 전체 행 수 분석
 * 2. Column A (PK): product_id 중복 체크
 * 3. Column H (표준 코드): std_code 중복 체크 (UNIQUE 제약)
 * 4. Column E (상품명): product_name 중복 가능성
 * 5. Column C + V (제조사 + 보청기타입) 조합 중복
 * 6. Column C + X~AB (제조사 + 각 출력값) 조합 중복
 * 7. 빈 값이나 null 값 체크
 */
public class ExcelDataAnalyzer {

    private static final String EXCEL_FILE_NAME = "상품데이터양식-250822_최종.xlsx";
    
    // 컬럼 인덱스 매핑 (0부터 시작)
    private static final int COL_PRODUCT_ID = 0;        // A: PK (product_id)
    private static final int COL_CATEGORY = 1;          // B: 카테고리
    private static final int COL_MANUFACTURER = 2;      // C: 제조사
    private static final int COL_PLATFORM = 3;          // D: 플랫폼
    private static final int COL_PRODUCT_NAME = 4;      // E: 상품명
    private static final int COL_PRODUCT_NAME_KOR = 5;  // F: 상품명(한글)
    private static final int COL_PRODUCT_CODE = 6;      // G: 상품코드
    private static final int COL_STD_CODE = 7;          // H: 표준코드 (UNIQUE 제약)
    private static final int COL_ALIAS = 8;             // I: 추가검색어
    private static final int COL_MARGIN_RATE = 9;       // J: 마진율
    private static final int COL_MARGIN_AMOUNT = 10;    // K: 마진액
    private static final int COL_REMARKS = 11;          // L: 비고
    private static final int COL_OWN_BRAND = 12;        // M: 자사상품여부
    private static final int COL_TAX_TYPE = 13;         // N: 세금타입
    private static final int COL_AVAILABLE = 14;        // O: 판매중/단종
    private static final int COL_PROMOTION = 15;        // P: 프로모션여부
    private static final int COL_HQ_PRICE = 16;         // Q: 본부가
    private static final int COL_PH_PRICE = 17;         // R: PH지점가
    private static final int COL_FRANCHISE_PRICE = 18;  // S: 기존지점가
    private static final int COL_NEW_FRANCHISE_PRICE = 19; // T: 신규지점가
    private static final int COL_SPECIAL_PRICE1 = 20;   // U: 특별가1
    private static final int COL_HEARING_AID_TYPE = 21; // V: 보청기타입
    private static final int COL_SPECIAL_PRICE2 = 22;   // W: 특별가2
    private static final int COL_OUTPUT1 = 23;          // X: 출력1
    private static final int COL_OUTPUT2 = 24;          // Y: 출력2
    private static final int COL_OUTPUT3 = 25;          // Z: 출력3
    private static final int COL_OUTPUT4 = 26;          // AA: 출력4
    private static final int COL_OUTPUT5 = 27;          // AB: 출력5

    @Test
    @DisplayName("Excel 파일 중복 데이터 분석")
    public void analyzeExcelDuplicates() {
        try {
            ClassPathResource resource = new ClassPathResource(EXCEL_FILE_NAME);
            
            if (!resource.exists()) {
                System.out.println("❌ 분석할 Excel 파일이 없습니다.");
                System.out.println("📁 파일 위치: src/test/resources/" + EXCEL_FILE_NAME);
                return;
            }

            System.out.println("📊 Excel 데이터 중복 분석을 시작합니다...");
            System.out.println("📁 파일: " + EXCEL_FILE_NAME);
            System.out.println("================================================================================");

            try (InputStream inputStream = resource.getInputStream();
                 Workbook workbook = new XSSFWorkbook(inputStream)) {

                Sheet sheet = workbook.getSheetAt(0);
                
                // 분석 데이터 수집
                AnalysisData data = collectData(sheet);
                
                // 분석 결과 출력
                printAnalysisResults(data);
                
            }
            
        } catch (IOException e) {
            System.err.println("❌ 파일 읽기 오류: " + e.getMessage());
        }
    }

    /**
     * Excel 시트에서 데이터를 수집합니다
     */
    private AnalysisData collectData(Sheet sheet) {
        AnalysisData data = new AnalysisData();
        
        int totalRows = sheet.getLastRowNum() + 1;
        int dataRows = Math.max(0, totalRows - 1); // 헤더 제외
        
        data.setTotalRows(totalRows);
        data.setDataRows(dataRows);
        
        System.out.println("🔍 데이터 수집 중... (전체 " + totalRows + "행, 데이터 " + dataRows + "행)");
        
        // 헤더가 아닌 데이터 행만 처리 (1행부터)
        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) {
                data.addEmptyRow(i + 1); // 1-based 행 번호
                continue;
            }
            
            processDataRow(row, i + 1, data); // 1-based 행 번호 전달
        }
        
        return data;
    }

    /**
     * 개별 데이터 행을 처리합니다
     */
    private void processDataRow(Row row, int rowNum, AnalysisData data) {
        // Column A (PK): product_id
        String productId = getCellValueAsString(row.getCell(COL_PRODUCT_ID));
        if (productId != null && !productId.trim().isEmpty()) {
            data.addProductId(productId.trim(), rowNum);
        } else {
            data.addNullValue("product_id (A열)", rowNum);
        }
        
        // Column H: std_code (UNIQUE 제약)
        String stdCode = getCellValueAsString(row.getCell(COL_STD_CODE));
        if (stdCode != null && !stdCode.trim().isEmpty()) {
            data.addStdCode(stdCode.trim(), rowNum);
        } else {
            data.addNullValue("std_code (H열)", rowNum);
        }
        
        // Column E: product_name
        String productName = getCellValueAsString(row.getCell(COL_PRODUCT_NAME));
        if (productName != null && !productName.trim().isEmpty()) {
            data.addProductName(productName.trim(), rowNum);
        } else {
            data.addNullValue("product_name (E열)", rowNum);
        }
        
        // Column C: manufacturer_id
        String manufacturer = getCellValueAsString(row.getCell(COL_MANUFACTURER));
        
        // Column V: hearing_aid_type
        String hearingAidType = getCellValueAsString(row.getCell(COL_HEARING_AID_TYPE));
        
        // 제조사 + 보청기타입 조합
        if (manufacturer != null && hearingAidType != null && 
            !manufacturer.trim().isEmpty() && !hearingAidType.trim().isEmpty()) {
            String combination = manufacturer.trim() + "|" + hearingAidType.trim();
            data.addManufacturerTypeCombination(combination, rowNum);
        }
        
        // Column C + X~AB: 제조사 + 각 출력값 조합
        if (manufacturer != null && !manufacturer.trim().isEmpty()) {
            for (int outputCol = COL_OUTPUT1; outputCol <= COL_OUTPUT5; outputCol++) {
                String output = getCellValueAsString(row.getCell(outputCol));
                if (output != null && !output.trim().isEmpty()) {
                    String combination = manufacturer.trim() + "|" + output.trim();
                    char outputLetter = (char)('X' + (outputCol - COL_OUTPUT1));
                    data.addManufacturerOutputCombination(combination, rowNum, outputLetter + "열");
                }
            }
        }
    }

    /**
     * 셀 값을 문자열로 변환
     */
    private String getCellValueAsString(Cell cell) {
        if (cell == null) {
            return null;
        }
        
        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue();
            case NUMERIC:
                if (DateUtil.isCellDateFormatted(cell)) {
                    return cell.getLocalDateTimeCellValue().toString();
                } else {
                    return String.valueOf((long) cell.getNumericCellValue());
                }
            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());
            case FORMULA:
                return cell.getCellFormula();
            case BLANK:
                return null;
            default:
                return null;
        }
    }

    /**
     * 분석 결과를 출력합니다
     */
    private void printAnalysisResults(AnalysisData data) {
        System.out.println("\n📋 Excel 데이터 분석 결과");
        System.out.println("================================================================================");
        
        // 1. 기본 통계
        printBasicStatistics(data);
        
        // 2. 중복 데이터 분석
        printDuplicateAnalysis(data);
        
        // 3. 빈 값/null 값 분석
        printNullValueAnalysis(data);
        
        // 4. 종합 위험도 평가
        printRiskAssessment(data);
    }

    /**
     * 기본 통계 출력
     */
    private void printBasicStatistics(AnalysisData data) {
        System.out.println("\n📊 기본 통계");
        System.out.println("--------------------------------------------------");
        System.out.println("전체 행 수: " + data.getTotalRows() + "행 (헤더 포함)");
        System.out.println("데이터 행 수: " + data.getDataRows() + "행 (헤더 제외)");
        System.out.println("빈 행 수: " + data.getEmptyRows().size() + "행");
        
        if (!data.getEmptyRows().isEmpty()) {
            System.out.println("빈 행 위치: " + data.getEmptyRows());
        }
    }

    /**
     * 중복 데이터 분석 출력
     */
    private void printDuplicateAnalysis(AnalysisData data) {
        System.out.println("\n🔍 중복 데이터 분석");
        System.out.println("--------------------------------------------------");
        
        // PK (product_id) 중복 검사
        Map<String, List<Integer>> productIdDuplicates = findDuplicates(data.getProductIds());
        printDuplicateResults("Column A (product_id) - PRIMARY KEY", productIdDuplicates, "🚨 CRITICAL", 0);
        
        // 표준 코드 중복 검사 (UNIQUE 제약)
        Map<String, List<Integer>> stdCodeDuplicates = findDuplicates(data.getStdCodes());
        printDuplicateResults("Column H (std_code) - UNIQUE 제약", stdCodeDuplicates, "🚨 CRITICAL", 10);
        
        // 상품명 중복 검사 (상위 10개만 표시)
        Map<String, List<Integer>> productNameDuplicates = findDuplicates(data.getProductNames());
        printDuplicateResults("Column E (product_name)", productNameDuplicates, "⚠️ WARNING", 10);
        
        // 제조사+보청기타입 조합 중복 (상위 10개만 표시)
        Map<String, List<Integer>> manufacturerTypeDuplicates = findDuplicates(data.getManufacturerTypeCombinations());
        printDuplicateResults("제조사 + 보청기타입 조합 (C+V열)", manufacturerTypeDuplicates, "⚠️ WARNING", 10);
        
        // 제조사+출력값 조합 중복 요약
        printManufacturerOutputDuplicatesSummary(data);
    }

    /**
     * 제조사+출력값 조합 중복 요약 분석
     */
    private void printManufacturerOutputDuplicatesSummary(AnalysisData data) {
        System.out.println("\n📈 제조사 + 출력값 조합 중복 (C + X~AB열) - 요약:");
        
        Map<String, List<ManufacturerOutputEntry>> outputDuplicates = new HashMap<>();
        
        // 출력값별로 중복 그룹화
        for (Map.Entry<String, ManufacturerOutputEntry> entry : data.getManufacturerOutputCombinations().entrySet()) {
            String combination = entry.getKey();
            ManufacturerOutputEntry outputEntry = entry.getValue();
            
            // 실제 조합값 추출 (combination에서 rowNum과 columnName 제거)
            String actualCombination = combination.substring(0, combination.lastIndexOf("|"));
            actualCombination = actualCombination.substring(0, actualCombination.lastIndexOf("|"));
            
            outputDuplicates.computeIfAbsent(actualCombination, k -> new ArrayList<>()).add(outputEntry);
        }
        
        // 중복이 있는 조합들만 필터링
        List<Map.Entry<String, List<ManufacturerOutputEntry>>> duplicateEntries = outputDuplicates.entrySet().stream()
            .filter(entry -> entry.getValue().size() > 1)
            .sorted((e1, e2) -> Integer.compare(e2.getValue().size(), e1.getValue().size()))
            .limit(10) // 상위 10개만
            .collect(Collectors.toList());
        
        if (duplicateEntries.isEmpty()) {
            System.out.println("  ✅ 중복 없음");
        } else {
            System.out.println("  🔴 " + outputDuplicates.entrySet().stream()
                .mapToInt(entry -> entry.getValue().size() > 1 ? 1 : 0)
                .sum() + "개의 중복 조합 발견 (상위 10개 표시):");
            
            for (Map.Entry<String, List<ManufacturerOutputEntry>> entry : duplicateEntries) {
                String combination = entry.getKey();
                List<ManufacturerOutputEntry> duplicates = entry.getValue();
                
                System.out.println("    - " + combination + " (" + duplicates.size() + "회 중복)");
                // 처음 3개 행만 표시
                for (int i = 0; i < Math.min(3, duplicates.size()); i++) {
                    ManufacturerOutputEntry duplicate = duplicates.get(i);
                    System.out.println("      → " + duplicate.getColumnName() + " 행: " + duplicate.getRowNumber());
                }
                if (duplicates.size() > 3) {
                    System.out.println("      → ... 외 " + (duplicates.size() - 3) + "개");
                }
            }
        }
    }

    /**
     * 중복 데이터 찾기
     */
    private Map<String, List<Integer>> findDuplicates(Map<String, List<Integer>> dataMap) {
        return dataMap.entrySet().stream()
            .filter(entry -> entry.getValue().size() > 1)
            .collect(Collectors.toMap(
                Map.Entry::getKey,
                Map.Entry::getValue
            ));
    }

    /**
     * 중복 결과 출력 (제한된 개수)
     */
    private void printDuplicateResults(String title, Map<String, List<Integer>> duplicates, String severity, int maxShow) {
        System.out.println("\n" + severity + " " + title + ":");
        
        if (duplicates.isEmpty()) {
            System.out.println("  ✅ 중복 없음");
        } else {
            System.out.println("  🔴 " + duplicates.size() + "개의 중복 값 발견" + 
                (maxShow > 0 && duplicates.size() > maxShow ? " (상위 " + maxShow + "개 표시)" : "") + ":");
            
            duplicates.entrySet().stream()
                .sorted((e1, e2) -> Integer.compare(e2.getValue().size(), e1.getValue().size())) // 중복 개수 내림차순
                .limit(maxShow > 0 ? maxShow : Long.MAX_VALUE)
                .forEach(entry -> {
                    String value = entry.getKey();
                    List<Integer> rows = entry.getValue();
                    System.out.println("    - 값: \"" + value + "\" → 행: " + rows + " (" + rows.size() + "회 중복)");
                });
            
            if (maxShow > 0 && duplicates.size() > maxShow) {
                System.out.println("    ... 외 " + (duplicates.size() - maxShow) + "개 더 있음");
            }
        }
    }

    /**
     * null/빈 값 분석 출력
     */
    private void printNullValueAnalysis(AnalysisData data) {
        System.out.println("\n🚫 빈 값/NULL 값 분석");
        System.out.println("--------------------------------------------------");
        
        if (data.getNullValues().isEmpty()) {
            System.out.println("✅ 필수 컬럼에 빈 값이 없습니다.");
        } else {
            System.out.println("⚠️ 빈 값이 발견된 컬럼들:");
            
            data.getNullValues().entrySet().stream()
                .sorted((e1, e2) -> Integer.compare(e2.getValue().size(), e1.getValue().size()))
                .forEach(entry -> {
                    String column = entry.getKey();
                    List<Integer> rows = entry.getValue();
                    
                    if (rows.size() <= 10) {
                        System.out.println("  - " + column + ": " + rows.size() + "개 행 → " + rows);
                    } else {
                        System.out.println("  - " + column + ": " + rows.size() + "개 행 → " + 
                            rows.subList(0, 10) + " ... 외 " + (rows.size() - 10) + "개");
                    }
                });
        }
    }

    /**
     * 위험도 평가 출력
     */
    private void printRiskAssessment(AnalysisData data) {
        System.out.println("\n🎯 데이터베이스 제약사항 위험도 평가");
        System.out.println("--------------------------------------------------");
        
        int criticalIssues = 0;
        int warningIssues = 0;
        
        // PRIMARY KEY 중복 체크
        Map<String, List<Integer>> pkDuplicates = findDuplicates(data.getProductIds());
        if (!pkDuplicates.isEmpty()) {
            criticalIssues++;
            System.out.println("🚨 CRITICAL: PRIMARY KEY (product_id) 중복 " + pkDuplicates.size() + "건");
        }
        
        // UNIQUE 제약 중복 체크
        Map<String, List<Integer>> uniqueDuplicates = findDuplicates(data.getStdCodes());
        if (!uniqueDuplicates.isEmpty()) {
            criticalIssues++;
            System.out.println("🚨 CRITICAL: UNIQUE 제약 (std_code) 중복 " + uniqueDuplicates.size() + "건");
            // 구체적인 중복 값들 표시
            uniqueDuplicates.forEach((value, rows) -> {
                System.out.println("  → \"" + value + "\" 중복 행: " + rows);
            });
        }
        
        // 상품명 중복 체크
        Map<String, List<Integer>> nameDuplicates = findDuplicates(data.getProductNames());
        if (!nameDuplicates.isEmpty()) {
            warningIssues++;
            System.out.println("⚠️ WARNING: 상품명 중복 " + nameDuplicates.size() + "건 (비즈니스 로직 확인 필요)");
        }
        
        // 조합 중복 체크
        Map<String, List<Integer>> typeComboDuplicates = findDuplicates(data.getManufacturerTypeCombinations());
        if (!typeComboDuplicates.isEmpty()) {
            warningIssues++;
            System.out.println("⚠️ WARNING: 제조사+타입 조합 중복 " + typeComboDuplicates.size() + "건");
        }
        
        // NULL 값 체크
        if (!data.getNullValues().isEmpty()) {
            warningIssues++;
            int totalNulls = data.getNullValues().values().stream()
                .mapToInt(List::size)
                .sum();
            System.out.println("⚠️ WARNING: 필수 컬럼 빈 값 " + totalNulls + "건");
        }
        
        // 종합 평가
        System.out.println("\n🏆 종합 평가:");
        if (criticalIssues == 0 && warningIssues == 0) {
            System.out.println("✅ 모든 검사 통과 - 데이터베이스 삽입 가능");
        } else {
            System.out.println("🔴 발견된 이슈: CRITICAL " + criticalIssues + "건, WARNING " + warningIssues + "건");
            
            if (criticalIssues > 0) {
                System.out.println("🚨 데이터베이스 제약사항 위반 - 삽입 전 수정 필요");
            } else {
                System.out.println("⚠️ 비즈니스 로직 검토 권장 - 삽입 가능하지만 주의 필요");
            }
        }
        
        // 권장사항
        System.out.println("\n💡 권장사항:");
        if (criticalIssues > 0) {
            System.out.println("1. PRIMARY KEY와 UNIQUE 제약 중복을 우선 해결하세요");
            if (!findDuplicates(data.getStdCodes()).isEmpty()) {
                System.out.println("   - std_code 중복: 각 표준코드는 고유해야 합니다");
            }
        }
        if (warningIssues > 0) {
            System.out.println("2. 상품명 중복과 조합 중복을 비즈니스 요구사항에 따라 검토하세요");
        }
        if (!data.getNullValues().isEmpty()) {
            System.out.println("3. 필수 컬럼의 빈 값을 채우거나 기본값 처리를 고려하세요");
        }
        System.out.println("4. 데이터 정제 후 다시 분석을 실행하세요");
        
        System.out.println("\n🔧 수정 방법:");
        if (!findDuplicates(data.getStdCodes()).isEmpty()) {
            System.out.println("- std_code 중복: Excel에서 H열의 중복값을 고유한 값으로 변경");
        }
        if (!findDuplicates(data.getProductNames()).isEmpty()) {
            System.out.println("- product_name 중복: 동일 상품의 옵션인지 확인 후 고유한 이름으로 변경");
        }
    }

    /**
     * 분석 데이터를 담는 내부 클래스
     */
    private static class AnalysisData {
        private int totalRows;
        private int dataRows;
        private List<Integer> emptyRows = new ArrayList<>();
        
        // 중복 체크 대상 데이터
        private Map<String, List<Integer>> productIds = new HashMap<>();
        private Map<String, List<Integer>> stdCodes = new HashMap<>();
        private Map<String, List<Integer>> productNames = new HashMap<>();
        private Map<String, List<Integer>> manufacturerTypeCombinations = new HashMap<>();
        private Map<String, ManufacturerOutputEntry> manufacturerOutputCombinations = new HashMap<>();
        
        // NULL/빈 값 체크
        private Map<String, List<Integer>> nullValues = new HashMap<>();
        
        // Getters and setters
        public int getTotalRows() { return totalRows; }
        public void setTotalRows(int totalRows) { this.totalRows = totalRows; }
        public int getDataRows() { return dataRows; }
        public void setDataRows(int dataRows) { this.dataRows = dataRows; }
        public List<Integer> getEmptyRows() { return emptyRows; }
        public Map<String, List<Integer>> getProductIds() { return productIds; }
        public Map<String, List<Integer>> getStdCodes() { return stdCodes; }
        public Map<String, List<Integer>> getProductNames() { return productNames; }
        public Map<String, List<Integer>> getManufacturerTypeCombinations() { return manufacturerTypeCombinations; }
        public Map<String, ManufacturerOutputEntry> getManufacturerOutputCombinations() { return manufacturerOutputCombinations; }
        public Map<String, List<Integer>> getNullValues() { return nullValues; }
        
        // 데이터 추가 메소드들
        public void addEmptyRow(int rowNumber) {
            emptyRows.add(rowNumber);
        }
        
        public void addProductId(String value, int rowNumber) {
            productIds.computeIfAbsent(value, k -> new ArrayList<>()).add(rowNumber);
        }
        
        public void addStdCode(String value, int rowNumber) {
            stdCodes.computeIfAbsent(value, k -> new ArrayList<>()).add(rowNumber);
        }
        
        public void addProductName(String value, int rowNumber) {
            productNames.computeIfAbsent(value, k -> new ArrayList<>()).add(rowNumber);
        }
        
        public void addManufacturerTypeCombination(String combination, int rowNumber) {
            manufacturerTypeCombinations.computeIfAbsent(combination, k -> new ArrayList<>()).add(rowNumber);
        }
        
        public void addManufacturerOutputCombination(String combination, int rowNumber, String columnName) {
            String key = combination + "|" + rowNumber + "|" + columnName;
            manufacturerOutputCombinations.put(key, new ManufacturerOutputEntry(rowNumber, columnName));
        }
        
        public void addNullValue(String columnName, int rowNumber) {
            nullValues.computeIfAbsent(columnName, k -> new ArrayList<>()).add(rowNumber);
        }
    }

    /**
     * 제조사+출력값 조합 엔트리
     */
    private static class ManufacturerOutputEntry {
        private final int rowNumber;
        private final String columnName;
        
        public ManufacturerOutputEntry(int rowNumber, String columnName) {
            this.rowNumber = rowNumber;
            this.columnName = columnName;
        }
        
        public int getRowNumber() { return rowNumber; }
        public String getColumnName() { return columnName; }
    }
}