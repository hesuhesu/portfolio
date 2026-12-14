package com.hanahearing.product;

import org.apache.poi.ss.usermodel.Cell;
import org.apache.poi.ss.usermodel.Row;
import org.apache.poi.ss.usermodel.Sheet;
import org.apache.poi.ss.usermodel.Workbook;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.junit.jupiter.api.Test;
import org.springframework.core.io.ClassPathResource;

import java.io.IOException;
import java.io.InputStream;
import java.util.*;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertTrue;

public class ProductExcelDuplicateTest {

    @Test
    public void testProductNameDuplicates() throws IOException {
        // 엑셀 파일 로드
        ClassPathResource resource = new ClassPathResource("상품데이터양식-250822_최종.xlsx");
        
        try (InputStream inputStream = resource.getInputStream();
             Workbook workbook = new XSSFWorkbook(inputStream)) {
            
            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트
            
            // E열(4번 인덱스)의 상품명 수집 (2번 로우부터 시작)
            Map<String, List<Integer>> productNameMap = new HashMap<>();
            
            System.out.println("=== 엑셀 파일 분석 시작 ===");
            System.out.println("총 로우 수: " + (sheet.getLastRowNum() + 1));
            
            for (int rowNum = 1; rowNum <= sheet.getLastRowNum(); rowNum++) { // 0-based index, 1부터 시작하면 2번 로우
                Row row = sheet.getRow(rowNum);
                if (row == null) continue;
                
                Cell cell = row.getCell(4); // E열 (0-based index로 4)
                if (cell == null) continue;
                
                String productName = getCellValueAsString(cell).trim();
                
                // 빈 문자열 무시
                if (productName.isEmpty()) continue;
                
                // 상품명과 로우 번호 매핑 (사용자에게 보여줄 때는 +1 해서 실제 엑셀 로우 번호로)
                productNameMap.computeIfAbsent(productName, k -> new ArrayList<>()).add(rowNum + 1);
            }
            
            System.out.println("분석된 고유 상품명 수: " + productNameMap.size());
            
            // 중복된 상품명 찾기 (정확히 일치하는 것만)
            Map<String, List<Integer>> duplicates = productNameMap.entrySet().stream()
                .filter(entry -> entry.getValue().size() > 1)
                .sorted((e1, e2) -> Integer.compare(e2.getValue().size(), e1.getValue().size())) // 중복 횟수로 정렬
                .collect(Collectors.toMap(
                    Map.Entry::getKey, 
                    Map.Entry::getValue,
                    (e1, e2) -> e1,
                    LinkedHashMap::new
                ));
            
            // 결과 출력
            System.out.println("\n=== 중복 검사 결과 ===");
            if (duplicates.isEmpty()) {
                System.out.println("✅ 중복된 상품명이 없습니다.");
            } else {
                System.out.println("❌ 중복된 상품명이 발견되었습니다:");
                System.out.println("총 " + duplicates.size() + "개의 중복된 상품명\n");
                
                // 상위 10개만 상세 출력
                int count = 0;
                for (Map.Entry<String, List<Integer>> entry : duplicates.entrySet()) {

                    
                    String productName = entry.getKey();
                    List<Integer> rows = entry.getValue();
                    
                    System.out.println((count + 1) + ". 상품명: \"" + productName + "\"");
                    System.out.println("   - 중복 횟수: " + rows.size() + "회");
                    System.out.println("   - 엑셀 로우 번호: " + rows);
                    System.out.println();
                    
                    count++;
                }
                
                // 통계 정보
                int totalDuplicateRows = duplicates.values().stream()
                    .mapToInt(List::size)
                    .sum();
                System.out.println("========================================");
                System.out.println("요약:");
                System.out.println("- 중복된 상품명 개수: " + duplicates.size() + "개");
                System.out.println("- 영향받는 총 로우 수: " + totalDuplicateRows + "개");
                System.out.println("========================================");
            }
            
            // 테스트 실패 조건: 중복이 있으면 실패
            assertTrue(duplicates.isEmpty(), 
                "중복된 상품명이 " + duplicates.size() + "개 발견되었습니다. 위의 상세 내용을 확인하세요.");
        }
    }
    
    @Test
    public void testProductGroupByBCDE() throws IOException {
        // 엑셀 파일 로드
        ClassPathResource resource = new ClassPathResource("상품데이터양식-250822_최종.xlsx");
        
        try (InputStream inputStream = resource.getInputStream();
             Workbook workbook = new XSSFWorkbook(inputStream)) {
            
            Sheet sheet = workbook.getSheetAt(0); // 첫 번째 시트
            
            // B, C, D, E 열로 그룹화 (인덱스: 1, 2, 3, 4)
            Map<String, List<Integer>> groupMap = new HashMap<>();
            
            System.out.println("=== B, C, D, E 열 그룹화 분석 시작 ===");
            System.out.println("총 로우 수: " + (sheet.getLastRowNum() + 1));
            System.out.println("\n[Column Info]");
            System.out.println("B열: 제조사");
            System.out.println("C열: 대분류"); 
            System.out.println("D열: 소분류");
            System.out.println("E열: 상품명");
            System.out.println();
            
            for (int rowNum = 1; rowNum <= sheet.getLastRowNum(); rowNum++) {
                Row row = sheet.getRow(rowNum);
                if (row == null) continue;
                
                // B, C, D, E 열 값 가져오기
                String colB = getCellValueAsString(row.getCell(1)).trim(); // 제조사
                String colC = getCellValueAsString(row.getCell(2)).trim(); // 대분류
                String colD = getCellValueAsString(row.getCell(3)).trim(); // 소분류
                String colE = getCellValueAsString(row.getCell(4)).trim(); // 상품명
                
                // 모든 컬럼이 비어있으면 무시
                if (colB.isEmpty() && colC.isEmpty() && colD.isEmpty() && colE.isEmpty()) {
                    continue;
                }
                
                // 그룹 키 생성 (B|C|D|E 형태)
                String groupKey = String.format("%s|%s|%s|%s", colB, colC, colD, colE);
                
                // 그룹에 로우 번호 추가
                groupMap.computeIfAbsent(groupKey, k -> new ArrayList<>()).add(rowNum + 1);
            }
            
            System.out.println("분석된 고유 조합 수: " + groupMap.size());
            
            // 중복된 조합 찾기
            Map<String, List<Integer>> duplicates = groupMap.entrySet().stream()
                .filter(entry -> entry.getValue().size() > 1)
                .sorted((e1, e2) -> Integer.compare(e2.getValue().size(), e1.getValue().size()))
                .collect(Collectors.toMap(
                    Map.Entry::getKey,
                    Map.Entry::getValue,
                    (e1, e2) -> e1,
                    LinkedHashMap::new
                ));
            
            // 결과 출력
            System.out.println("\n=== B, C, D, E 열 조합 중복 검사 결과 ===");
            if (duplicates.isEmpty()) {
                System.out.println("✅ B, C, D, E 열 조합의 중복이 없습니다.");
            } else {
                System.out.println("❌ B, C, D, E 열 조합의 중복이 발견되었습니다:");
                System.out.println("총 " + duplicates.size() + "개의 중복된 조합\n");
                
                // 상위 10개만 상세 출력
                int count = 0;
                for (Map.Entry<String, List<Integer>> entry : duplicates.entrySet()) {
                    if (count >= 10) {
                        System.out.println("... 그 외 " + (duplicates.size() - 10) + "개의 중복된 조합이 더 있습니다.");
                        break;
                    }
                    
                    String groupKey = entry.getKey();
                    List<Integer> rows = entry.getValue();
                    String[] parts = groupKey.split("\\|", -1);
                    
                    System.out.println((count + 1) + ". 중복 조합:");
                    System.out.println("   제조사(B): \"" + parts[0] + "\"");
                    System.out.println("   대분류(C): \"" + parts[1] + "\"");
                    System.out.println("   소분류(D): \"" + parts[2] + "\"");
                    System.out.println("   상품명(E): \"" + parts[3] + "\"");
                    System.out.println("   - 중복 횟수: " + rows.size() + "회");
                    System.out.println("   - 엑셀 로우 번호: " + rows);
                    System.out.println();
                    
                    count++;
                }
                
                // 통계 정보
                int totalDuplicateRows = duplicates.values().stream()
                    .mapToInt(List::size)
                    .sum();
                System.out.println("========================================");
                System.out.println("요약:");
                System.out.println("- 중복된 조합 개수: " + duplicates.size() + "개");
                System.out.println("- 영향받는 총 로우 수: " + totalDuplicateRows + "개");
                System.out.println("========================================");
            }
            
            // 테스트는 실패하지 않고 정보만 출력
            assertTrue(true, "B, C, D, E 열 조합 분석 완료");
        }
    }
    
    /**
     * 셀 값을 문자열로 변환 (정확한 텍스트만)
     */
    private String getCellValueAsString(Cell cell) {
        if (cell == null) {
            return "";
        }
        
        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue();
            case NUMERIC:
                // 숫자를 문자열로 변환 (소수점 제거)
                double numericValue = cell.getNumericCellValue();
                if (numericValue == Math.floor(numericValue)) {
                    return String.format("%.0f", numericValue);
                } else {
                    return String.valueOf(numericValue);
                }
            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());
            case FORMULA:
                // 수식 셀의 경우 계산된 값 가져오기
                try {
                    return cell.getStringCellValue();
                } catch (IllegalStateException e) {
                    try {
                        double numValue = cell.getNumericCellValue();
                        if (numValue == Math.floor(numValue)) {
                            return String.format("%.0f", numValue);
                        } else {
                            return String.valueOf(numValue);
                        }
                    } catch (Exception ex) {
                        return "";
                    }
                }
            case BLANK:
                return "";
            default:
                return "";
        }
    }
}