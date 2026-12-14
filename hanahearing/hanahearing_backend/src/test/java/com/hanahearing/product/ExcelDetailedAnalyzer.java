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
 * Excel 파일 상세 중복 데이터 분석기
 * 
 * @description 중복 데이터의 구체적인 내용을 CSV 형태로 출력하여 수정을 용이하게 합니다.
 * @since 2025-08-29
 */
public class ExcelDetailedAnalyzer {

    private static final String EXCEL_FILE_NAME = "상품데이터양식.xlsx";
    
    // 컬럼 인덱스 매핑
    private static final int COL_PRODUCT_ID = 0;        // A: PK
    private static final int COL_CATEGORY = 1;          // B: 카테고리
    private static final int COL_MANUFACTURER = 2;      // C: 제조사
    private static final int COL_PLATFORM = 3;          // D: 플랫폼
    private static final int COL_PRODUCT_NAME = 4;      // E: 상품명
    private static final int COL_PRODUCT_NAME_KOR = 5;  // F: 상품명(한글)
    private static final int COL_PRODUCT_CODE = 6;      // G: 상품코드
    private static final int COL_STD_CODE = 7;          // H: 표준코드

    @Test
    @DisplayName("UNIQUE 제약 위반 상세 분석")
    public void analyzeUniqueConstraintViolations() {
        try {
            ClassPathResource resource = new ClassPathResource(EXCEL_FILE_NAME);
            
            if (!resource.exists()) {
                System.out.println("❌ 분석할 Excel 파일이 없습니다.");
                return;
            }

            System.out.println("📊 UNIQUE 제약 위반 상세 분석");
            System.out.println("================================================================================");

            try (InputStream inputStream = resource.getInputStream();
                 Workbook workbook = new XSSFWorkbook(inputStream)) {

                Sheet sheet = workbook.getSheetAt(0);
                analyzeUniqueViolations(sheet);
                
            }
            
        } catch (IOException e) {
            System.err.println("❌ 파일 읽기 오류: " + e.getMessage());
        }
    }

    /**
     * UNIQUE 제약 위반 분석
     */
    private void analyzeUniqueViolations(Sheet sheet) {
        Map<String, List<Integer>> stdCodes = new HashMap<>();
        
        // 데이터 수집
        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) continue;
            
            String stdCode = getCellValueAsString(row.getCell(COL_STD_CODE));
            if (stdCode != null && !stdCode.trim().isEmpty()) {
                stdCodes.computeIfAbsent(stdCode.trim(), k -> new ArrayList<>()).add(i + 1);
            }
        }
        
        // 중복 데이터만 필터링
        Map<String, List<Integer>> duplicates = stdCodes.entrySet().stream()
            .filter(entry -> entry.getValue().size() > 1)
            .collect(Collectors.toMap(
                Map.Entry::getKey,
                Map.Entry::getValue
            ));
        
        if (duplicates.isEmpty()) {
            System.out.println("✅ std_code 중복 없음");
            return;
        }
        
        System.out.println("🚨 std_code 중복 상세 분석 (" + duplicates.size() + "건):");
        System.out.println("================================================================================");
        
        // 각 중복 그룹 상세 분석
        duplicates.forEach((stdCode, rows) -> {
            System.out.println("\n🔴 중복 std_code: \"" + stdCode + "\" (행: " + rows + ")");
            System.out.println("행번호\t카테고리\t제조사\t플랫폼\t상품명\t상품명(한글)\t상품코드");
            System.out.println("------------------------------------------------------------------------");
            
            for (Integer rowNum : rows) {
                Row row = sheet.getRow(rowNum - 1); // 0-based 인덱스
                if (row != null) {
                    String category = getCellValueAsString(row.getCell(COL_CATEGORY));
                    String manufacturer = getCellValueAsString(row.getCell(COL_MANUFACTURER));
                    String platform = getCellValueAsString(row.getCell(COL_PLATFORM));
                    String productName = getCellValueAsString(row.getCell(COL_PRODUCT_NAME));
                    String productNameKor = getCellValueAsString(row.getCell(COL_PRODUCT_NAME_KOR));
                    String productCode = getCellValueAsString(row.getCell(COL_PRODUCT_CODE));
                    
                    System.out.printf("%d\t%s\t%s\t%s\t%s\t%s\t%s%n",
                        rowNum,
                        nullSafe(category),
                        nullSafe(manufacturer),
                        nullSafe(platform),
                        nullSafe(productName),
                        nullSafe(productNameKor),
                        nullSafe(productCode));
                }
            }
        });
        
        System.out.println("\n💡 수정 가이드:");
        System.out.println("1. 각 std_code는 고유해야 합니다");
        System.out.println("2. 동일한 std_code를 가진 행들을 검토하여 적절한 고유 코드로 변경하세요");
        System.out.println("3. 예: MH0111004719 → MH0111004719_1, MH0111004719_2, MH0111004719_3");
    }

    @Test
    @DisplayName("높은 중복도 상품명 상세 분석")
    public void analyzeHighDuplicateProductNames() {
        try {
            ClassPathResource resource = new ClassPathResource(EXCEL_FILE_NAME);
            
            if (!resource.exists()) {
                System.out.println("❌ 분석할 Excel 파일이 없습니다.");
                return;
            }

            System.out.println("📊 높은 중복도 상품명 상세 분석");
            System.out.println("================================================================================");

            try (InputStream inputStream = resource.getInputStream();
                 Workbook workbook = new XSSFWorkbook(inputStream)) {

                Sheet sheet = workbook.getSheetAt(0);
                analyzeHighDuplicateNames(sheet);
                
            }
            
        } catch (IOException e) {
            System.err.println("❌ 파일 읽기 오류: " + e.getMessage());
        }
    }

    /**
     * 높은 중복도 상품명 분석 (4회 이상 중복)
     */
    private void analyzeHighDuplicateNames(Sheet sheet) {
        Map<String, List<Integer>> productNames = new HashMap<>();
        
        // 데이터 수집
        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) continue;
            
            String productName = getCellValueAsString(row.getCell(COL_PRODUCT_NAME));
            if (productName != null && !productName.trim().isEmpty()) {
                productNames.computeIfAbsent(productName.trim(), k -> new ArrayList<>()).add(i + 1);
            }
        }
        
        // 4회 이상 중복되는 상품명만 필터링
        Map<String, List<Integer>> highDuplicates = productNames.entrySet().stream()
            .filter(entry -> entry.getValue().size() >= 4)
            .collect(Collectors.toMap(
                Map.Entry::getKey,
                Map.Entry::getValue
            ));
        
        if (highDuplicates.isEmpty()) {
            System.out.println("✅ 4회 이상 중복되는 상품명 없음");
            return;
        }
        
        System.out.println("⚠️ 4회 이상 중복되는 상품명 (" + highDuplicates.size() + "개):");
        System.out.println("================================================================================");
        
        // 중복 횟수 내림차순 정렬
        List<Map.Entry<String, List<Integer>>> sortedDuplicates = highDuplicates.entrySet().stream()
            .sorted((e1, e2) -> Integer.compare(e2.getValue().size(), e1.getValue().size()))
            .limit(10) // 상위 10개만
            .collect(Collectors.toList());
        
        for (Map.Entry<String, List<Integer>> entry : sortedDuplicates) {
            String productName = entry.getKey();
            List<Integer> rows = entry.getValue();
            
            System.out.println("\n🔴 상품명: \"" + productName + "\" (" + rows.size() + "회 중복)");
            System.out.println("행번호\t카테고리\t제조사\t플랫폼\tstd_code");
            System.out.println("------------------------------------------------");
            
            for (Integer rowNum : rows) {
                Row row = sheet.getRow(rowNum - 1); // 0-based 인덱스
                if (row != null) {
                    String category = getCellValueAsString(row.getCell(COL_CATEGORY));
                    String manufacturer = getCellValueAsString(row.getCell(COL_MANUFACTURER));
                    String platform = getCellValueAsString(row.getCell(COL_PLATFORM));
                    String stdCode = getCellValueAsString(row.getCell(COL_STD_CODE));
                    
                    System.out.printf("%d\t%s\t%s\t%s\t%s%n",
                        rowNum,
                        nullSafe(category),
                        nullSafe(manufacturer),
                        nullSafe(platform),
                        nullSafe(stdCode));
                }
            }
        }
        
        System.out.println("\n💡 분석 결과:");
        System.out.println("- 동일한 상품명이지만 다른 제조사/플랫폼인 경우: 상품명을 구체적으로 수정");
        System.out.println("- 동일 제조사/플랫폼인 경우: 옵션이나 버전을 상품명에 포함");
        System.out.println("- 예: '리시버' → '리시버(PHONAK)', '리시버(SIGNIA)'");
    }

    @Test
    @DisplayName("빈 값 패턴 분석")
    public void analyzeEmptyValuePatterns() {
        try {
            ClassPathResource resource = new ClassPathResource(EXCEL_FILE_NAME);
            
            if (!resource.exists()) {
                System.out.println("❌ 분석할 Excel 파일이 없습니다.");
                return;
            }

            System.out.println("📊 빈 값 패턴 분석");
            System.out.println("================================================================================");

            try (InputStream inputStream = resource.getInputStream();
                 Workbook workbook = new XSSFWorkbook(inputStream)) {

                Sheet sheet = workbook.getSheetAt(0);
                analyzeEmptyPatterns(sheet);
                
            }
            
        } catch (IOException e) {
            System.err.println("❌ 파일 읽기 오류: " + e.getMessage());
        }
    }

    /**
     * 빈 값 패턴 분석
     */
    private void analyzeEmptyPatterns(Sheet sheet) {
        int emptyProductIds = 0;
        int emptyStdCodes = 0;
        int hasProductIdButEmptyStdCode = 0;
        int hasStdCodeButEmptyProductId = 0;
        
        List<Integer> emptyProductIdRows = new ArrayList<>();
        List<Integer> emptyStdCodeRows = new ArrayList<>();
        
        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) continue;
            
            String productId = getCellValueAsString(row.getCell(COL_PRODUCT_ID));
            String stdCode = getCellValueAsString(row.getCell(COL_STD_CODE));
            
            boolean hasProductId = productId != null && !productId.trim().isEmpty();
            boolean hasStdCode = stdCode != null && !stdCode.trim().isEmpty();
            
            if (!hasProductId) {
                emptyProductIds++;
                emptyProductIdRows.add(i + 1);
            }
            
            if (!hasStdCode) {
                emptyStdCodes++;
                emptyStdCodeRows.add(i + 1);
            }
            
            // 패턴 분석
            if (hasProductId && !hasStdCode) {
                hasProductIdButEmptyStdCode++;
            } else if (!hasProductId && hasStdCode) {
                hasStdCodeButEmptyProductId++;
            }
        }
        
        System.out.println("📊 빈 값 통계:");
        System.out.println("- product_id 빈 값: " + emptyProductIds + "행");
        System.out.println("- std_code 빈 값: " + emptyStdCodes + "행");
        System.out.println("- product_id 있지만 std_code 없음: " + hasProductIdButEmptyStdCode + "행");
        System.out.println("- product_id 없지만 std_code 있음: " + hasStdCodeButEmptyProductId + "행");
        
        // 빈 product_id 샘플 (처음 20행)
        if (!emptyProductIdRows.isEmpty()) {
            System.out.println("\n🔍 빈 product_id 샘플 (처음 20행):");
            System.out.println("행번호\t카테고리\t제조사\t상품명\tstd_code");
            System.out.println("----------------------------------------------------");
            
            emptyProductIdRows.stream().limit(20).forEach(rowNum -> {
                Row row = sheet.getRow(rowNum - 1);
                if (row != null) {
                    String category = getCellValueAsString(row.getCell(COL_CATEGORY));
                    String manufacturer = getCellValueAsString(row.getCell(COL_MANUFACTURER));
                    String productName = getCellValueAsString(row.getCell(COL_PRODUCT_NAME));
                    String stdCode = getCellValueAsString(row.getCell(COL_STD_CODE));
                    
                    System.out.printf("%d\t%s\t%s\t%s\t%s%n",
                        rowNum,
                        nullSafe(category),
                        nullSafe(manufacturer),
                        nullSafe(productName),
                        nullSafe(stdCode));
                }
            });
            
            if (emptyProductIdRows.size() > 20) {
                System.out.println("... 외 " + (emptyProductIdRows.size() - 20) + "행 더 있음");
            }
        }
        
        System.out.println("\n💡 빈 값 처리 가이드:");
        System.out.println("1. product_id가 빈 경우: 신규 INSERT로 처리됩니다");
        System.out.println("2. std_code가 빈 경우: UNIQUE 제약에 문제없지만 비즈니스 요구사항 확인 필요");
        System.out.println("3. 모든 상품에 std_code가 필요한지 비즈니스팀과 확인하세요");
    }

    @Test
    @DisplayName("카테고리별 데이터 분포 분석")
    public void analyzeCategoryDistribution() {
        try {
            ClassPathResource resource = new ClassPathResource(EXCEL_FILE_NAME);
            
            if (!resource.exists()) {
                System.out.println("❌ 분석할 Excel 파일이 없습니다.");
                return;
            }

            System.out.println("📊 카테고리별 데이터 분포 분석");
            System.out.println("================================================================================");

            try (InputStream inputStream = resource.getInputStream();
                 Workbook workbook = new XSSFWorkbook(inputStream)) {

                Sheet sheet = workbook.getSheetAt(0);
                analyzeCategoryData(sheet);
                
            }
            
        } catch (IOException e) {
            System.err.println("❌ 파일 읽기 오류: " + e.getMessage());
        }
    }

    /**
     * 카테고리별 데이터 분석
     */
    private void analyzeCategoryData(Sheet sheet) {
        Map<String, Integer> categoryCount = new HashMap<>();
        Map<String, Integer> categoryWithStdCode = new HashMap<>();
        Map<String, Integer> categoryWithProductId = new HashMap<>();
        
        for (int i = 1; i <= sheet.getLastRowNum(); i++) {
            Row row = sheet.getRow(i);
            if (row == null) continue;
            
            String category = getCellValueAsString(row.getCell(COL_CATEGORY));
            String stdCode = getCellValueAsString(row.getCell(COL_STD_CODE));
            String productId = getCellValueAsString(row.getCell(COL_PRODUCT_ID));
            
            if (category != null && !category.trim().isEmpty()) {
                String cat = category.trim();
                categoryCount.put(cat, categoryCount.getOrDefault(cat, 0) + 1);
                
                if (stdCode != null && !stdCode.trim().isEmpty()) {
                    categoryWithStdCode.put(cat, categoryWithStdCode.getOrDefault(cat, 0) + 1);
                }
                
                if (productId != null && !productId.trim().isEmpty()) {
                    categoryWithProductId.put(cat, categoryWithProductId.getOrDefault(cat, 0) + 1);
                }
            }
        }
        
        System.out.println("📊 카테고리별 통계:");
        System.out.println("카테고리\t전체수\tproduct_id있음\tstd_code있음\tstd_code비율");
        System.out.println("----------------------------------------------------------------");
        
        categoryCount.entrySet().stream()
            .sorted((e1, e2) -> Integer.compare(e2.getValue(), e1.getValue()))
            .forEach(entry -> {
                String cat = entry.getKey();
                int total = entry.getValue();
                int withProductId = categoryWithProductId.getOrDefault(cat, 0);
                int withStdCode = categoryWithStdCode.getOrDefault(cat, 0);
                double stdCodeRate = total > 0 ? (double) withStdCode / total * 100 : 0;
                
                System.out.printf("%s\t%d\t%d\t%d\t%.1f%%%n",
                    cat, total, withProductId, withStdCode, stdCodeRate);
            });
        
        System.out.println("\n💡 분석 결과:");
        System.out.println("- 각 카테고리별로 std_code 완성도가 다름");
        System.out.println("- std_code가 없는 카테고리는 코드 생성 규칙 확인 필요");
        System.out.println("- product_id가 없는 경우는 모두 신규 INSERT 대상");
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
     * null 안전 문자열 변환
     */
    private String nullSafe(String value) {
        return value == null || value.trim().isEmpty() ? "[빈값]" : value.trim();
    }
}