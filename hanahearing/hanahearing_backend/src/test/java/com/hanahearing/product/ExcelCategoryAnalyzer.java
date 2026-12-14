package com.hanahearing.product;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.springframework.core.io.ClassPathResource;

import java.io.InputStream;
import java.util.*;

/**
 * Excel 파일의 카테고리별 데이터 분석
 */
public class ExcelCategoryAnalyzer {
    
    public static void main(String[] args) {
        try {
            String fileName = "상품데이터양식-250822_최종.xlsx";
            ClassPathResource resource = new ClassPathResource(fileName);
            
            try (InputStream inputStream = resource.getInputStream()) {
                Workbook workbook = fileName.endsWith(".xlsx") 
                    ? new XSSFWorkbook(inputStream)
                    : new HSSFWorkbook(inputStream);
                
                Sheet sheet = workbook.getSheetAt(0);
                
                Map<String, Integer> categoryCount = new HashMap<>();
                Map<String, List<Integer>> categoryRows = new HashMap<>();
                Map<String, Set<String>> categoryTypes = new HashMap<>();
                
                int totalRows = 0;
                int hearingAidRows = 0;
                int earmoldRows = 0;
                
                // 헤더 건너뛰고 데이터 분석
                for (int i = 1; i <= sheet.getLastRowNum(); i++) {
                    Row row = sheet.getRow(i);
                    if (row == null) continue;
                    
                    // Column B (index 1): 카테고리
                    String category = getCellStringValue(row.getCell(1));
                    // Column E (index 4): 상품명
                    String productName = getCellStringValue(row.getCell(4));
                    // Column V (index 21): 보청기 타입
                    String hearingAidType = getCellStringValue(row.getCell(21));
                    
                    if (category != null && !category.trim().isEmpty()) {
                        categoryCount.put(category, categoryCount.getOrDefault(category, 0) + 1);
                        categoryRows.computeIfAbsent(category, k -> new ArrayList<>()).add(i + 1);
                        
                        // 보청기 타입 수집
                        if (hearingAidType != null && !hearingAidType.trim().isEmpty()) {
                            categoryTypes.computeIfAbsent(category, k -> new HashSet<>()).add(hearingAidType);
                        }
                        
                        totalRows++;
                        
                        // 보청기 카테고리 확인
                        if ("보청기".equals(category)) {
                            hearingAidRows++;
                        }
                        
                        // 이어몰드 확인 (상품명에 이어몰드가 포함된 경우)
                        if (productName != null && productName.contains("이어몰드")) {
                            earmoldRows++;
                        }
                    }
                }
                
                System.out.println("=== Excel 카테고리 분석 결과 ===");
                System.out.println("전체 데이터 행: " + totalRows);
                System.out.println();
                
                System.out.println("=== 카테고리별 분포 ===");
                final int finalTotalRows = totalRows;
                categoryCount.entrySet().stream()
                    .sorted(Map.Entry.<String, Integer>comparingByValue().reversed())
                    .forEach(entry -> {
                        String cat = entry.getKey();
                        int count = entry.getValue();
                        System.out.println(String.format("%-10s: %4d개 (%.1f%%)", 
                            cat, count, (count * 100.0 / finalTotalRows)));
                        
                        // 카테고리별 타입 정보 출력
                        if (categoryTypes.containsKey(cat)) {
                            Set<String> types = categoryTypes.get(cat);
                            if (!types.isEmpty()) {
                                System.out.println("  → 보청기 타입: " + types);
                            }
                        }
                        
                        // 처음 3개 행 표시
                        List<Integer> rows = categoryRows.get(cat);
                        if (rows.size() > 0) {
                            System.out.println("  → 샘플 행: " + 
                                rows.subList(0, Math.min(3, rows.size())));
                        }
                    });
                
                System.out.println("\n=== 보청기 상세 정보가 저장될 카테고리 ===");
                System.out.println("보청기 카테고리: " + hearingAidRows + "개");
                System.out.println("이어몰드 포함 상품: " + earmoldRows + "개");
                System.out.println("예상 product_hearing_aid_detail 레코드 수: " + 
                    (hearingAidRows + earmoldRows) + "개");
                
                // 카테고리 ID 매핑 정보
                System.out.println("\n=== 카테고리 ID 매핑 예상 ===");
                System.out.println("보청기 → category_id = 1 (product_hearing_aid_detail 저장)");
                System.out.println("ACC → category_id = 2 또는 3");
                System.out.println("수리 → category_id = 4");
                System.out.println("소모품 → category_id = 5 또는 6");
                System.out.println("이어몰드 → category_id = 5 (isEarMold 조건으로 product_hearing_aid_detail 저장)");
                
                workbook.close();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    private static String getCellStringValue(Cell cell) {
        if (cell == null) return null;
        
        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue();
            case NUMERIC:
                if (DateUtil.isCellDateFormatted(cell)) {
                    return cell.getDateCellValue().toString();
                }
                double numericValue = cell.getNumericCellValue();
                if (numericValue == (long) numericValue) {
                    return String.valueOf((long) numericValue);
                }
                return String.valueOf(numericValue);
            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());
            case FORMULA:
                try {
                    return cell.getStringCellValue();
                } catch (Exception e) {
                    return String.valueOf(cell.getNumericCellValue());
                }
            default:
                return null;
        }
    }
}