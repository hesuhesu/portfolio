package com.hanahearing.product;

import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.springframework.core.io.ClassPathResource;

import java.io.InputStream;

/**
 * Excel 파일의 실제 데이터 행 수를 정확히 카운트하는 프로그램
 */
public class ExcelRowCounter {
    
    public static void main(String[] args) {
        try {
            String fileName = "상품데이터양식-250822_최종.xlsx";
            ClassPathResource resource = new ClassPathResource(fileName);
            
            try (InputStream inputStream = resource.getInputStream()) {
                Workbook workbook = fileName.endsWith(".xlsx") 
                    ? new XSSFWorkbook(inputStream)
                    : new HSSFWorkbook(inputStream);
                
                Sheet sheet = workbook.getSheetAt(0);
                
                int totalRows = 0;
                int dataRows = 0;
                int emptyRows = 0;
                int headerRow = 0;
                
                // 전체 행 반복
                for (int i = 0; i <= sheet.getLastRowNum(); i++) {
                    Row row = sheet.getRow(i);
                    
                    if (row == null) {
                        emptyRows++;
                        continue;
                    }
                    
                    // 첫 번째 행은 헤더
                    if (i == 0) {
                        headerRow = 1;
                        totalRows++;
                        continue;
                    }
                    
                    // 빈 행 체크 (모든 셀이 비어있거나 null)
                    boolean isEmpty = true;
                    for (int j = 0; j < 31; j++) { // 31개 컬럼 체크
                        Cell cell = row.getCell(j);
                        if (cell != null) {
                            String value = getCellStringValue(cell);
                            if (value != null && !value.trim().isEmpty()) {
                                isEmpty = false;
                                break;
                            }
                        }
                    }
                    
                    if (isEmpty) {
                        emptyRows++;
                    } else {
                        dataRows++;
                    }
                    totalRows++;
                }
                
                System.out.println("=== Excel Row Count Analysis ===");
                System.out.println("Total Rows (including header): " + totalRows);
                System.out.println("Header Row: " + headerRow);
                System.out.println("Data Rows: " + dataRows);
                System.out.println("Empty Rows: " + emptyRows);
                System.out.println("Sheet.getLastRowNum(): " + sheet.getLastRowNum());
                System.out.println("Physical Number of Rows: " + sheet.getPhysicalNumberOfRows());
                
                // 처음 5개와 마지막 5개 행의 데이터 샘플 출력
                System.out.println("\n=== First 5 Data Rows ===");
                int count = 0;
                for (int i = 1; i <= sheet.getLastRowNum() && count < 5; i++) {
                    Row row = sheet.getRow(i);
                    if (row != null && !isEmptyRow(row)) {
                        System.out.println("Row " + (i+1) + ": " + 
                            getCellStringValue(row.getCell(4)) + " | " +  // 상품명
                            getCellStringValue(row.getCell(2)) + " | " +  // 제조사
                            getCellStringValue(row.getCell(7)));          // std_code
                        count++;
                    }
                }
                
                System.out.println("\n=== Last 5 Data Rows ===");
                count = 0;
                for (int i = sheet.getLastRowNum(); i > 0 && count < 5; i--) {
                    Row row = sheet.getRow(i);
                    if (row != null && !isEmptyRow(row)) {
                        System.out.println("Row " + (i+1) + ": " + 
                            getCellStringValue(row.getCell(4)) + " | " +  // 상품명
                            getCellStringValue(row.getCell(2)) + " | " +  // 제조사
                            getCellStringValue(row.getCell(7)));          // std_code
                        count++;
                    }
                }
                
                workbook.close();
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    private static boolean isEmptyRow(Row row) {
        for (int j = 0; j < 31; j++) {
            Cell cell = row.getCell(j);
            if (cell != null) {
                String value = getCellStringValue(cell);
                if (value != null && !value.trim().isEmpty()) {
                    return false;
                }
            }
        }
        return true;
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