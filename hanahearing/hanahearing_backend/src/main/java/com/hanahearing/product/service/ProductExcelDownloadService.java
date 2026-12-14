package com.hanahearing.product.service;

import com.hanahearing.domain.Product;
import com.hanahearing.domain.ProductHearingAidDetail;
import com.hanahearing.product.mapper.ProductMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 상품 데이터 엑셀 다운로드 서비스
 * 업로드 양식과 동일한 포맷으로 현재 상품 데이터를 다운로드
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ProductExcelDownloadService {
    
    private final ProductMapper productMapper;
    
    /**
     * 상품 데이터를 엑셀 파일로 다운로드
     * @return 엑셀 파일 바이트 배열
     */
    public byte[] downloadProductsAsExcel() throws IOException {
        // 템플릿 엑셀 파일 로드
        ClassPathResource resource = new ClassPathResource("sample/상품데이터양식.xlsx");
        
        try (InputStream templateStream = resource.getInputStream();
             Workbook workbook = new XSSFWorkbook(templateStream);
             ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            
            Sheet sheet = workbook.getSheetAt(0);
            
            // 모든 상품 조회
            List<Product> products = productMapper.getAllProducts();
            
            // 상품별 hearing aid detail 조회를 위한 맵 생성
            List<Long> productIds = products.stream()
                    .map(Product::getProductId)
                    .collect(Collectors.toList());
            
            Map<Long, ProductHearingAidDetail> hearingAidDetailsMap = 
                    productMapper.getHearingAidDetailsByProductIds(productIds).stream()
                    .collect(Collectors.toMap(
                            ProductHearingAidDetail::getProductId,
                            detail -> detail,
                            (existing, replacement) -> existing
                    ));
            
            // 헤더 행 유지하고 데이터 행부터 작성 (row index 1부터)
            int rowIndex = 1;
            
            for (Product product : products) {
                Row row = sheet.createRow(rowIndex++);
                ProductHearingAidDetail detail = hearingAidDetailsMap.get(product.getProductId());
                
                // 엑셀 컬럼 매핑 (A~AE, 31개 컬럼)
                writeProductToRow(row, product, detail);
            }
            
            // 엑셀 파일 저장
            workbook.write(outputStream);
            return outputStream.toByteArray();
            
        } catch (IOException e) {
            log.error("Failed to generate Excel file", e);
            throw new RuntimeException("엑셀 파일 생성 실패", e);
        }
    }
    
    /**
     * 빈 템플릿 엑셀 파일 다운로드 (양식만)
     * @return 엑셀 파일 바이트 배열
     */
    public byte[] downloadEmptyTemplate() throws IOException {
        ClassPathResource resource = new ClassPathResource("상품데이터양식.xlsx");
        
        try (InputStream templateStream = resource.getInputStream();
             ByteArrayOutputStream outputStream = new ByteArrayOutputStream()) {
            
            // 템플릿 파일을 그대로 반환
            templateStream.transferTo(outputStream);
            return outputStream.toByteArray();
            
        } catch (IOException e) {
            log.error("Failed to load template Excel file", e);
            throw new RuntimeException("템플릿 파일 로드 실패", e);
        }
    }
    
    /**
     * Product와 ProductHearingAidDetail 데이터를 엑셀 행에 작성
     */
    private void writeProductToRow(Row row, Product product, ProductHearingAidDetail detail) {
        // A: PK
        createCell(row, 0, product.getProductId());
        
        // B: 상품 분류 (카테고리명 조회 필요)
        String categoryName = productMapper.getCategoryNameById(product.getCategoryId());
        createCell(row, 1, categoryName);
        
        // C: 제조사명
        String manufacturerName = productMapper.getManufacturerNameById(product.getManufacturerId());
        createCell(row, 2, manufacturerName);
        
        // D: 플랫폼명
        String platformName = productMapper.getPlatformNameById(product.getPlatformId());
        createCell(row, 3, platformName);
        
        // E: 상품명
        createCell(row, 4, product.getProductName());
        
        // F: 상품명(한글)
        createCell(row, 5, product.getProductNameKor());
        
        // G: 풀네임 (현재 미사용, 빈칸)
        createCell(row, 6, "");
        
        // H: 표준 코드
        createCell(row, 7, product.getStdCode());
        
        // I: 자사제품 여부
        createCell(row, 8, Boolean.TRUE.equals(product.getOwnBrand()) ? "Y" : "N");
        
        // J: 과세/영세
        createCell(row, 9, "T".equals(product.getTaxType()) ? "과세" : "영세");
        
        // K: H본부가
        createCell(row, 10, product.getHqPrice());
        
        // L: S지점가
        createCell(row, 11, product.getNewFranchisePrice());
        
        // M: G지점가
        createCell(row, 12, product.getFranchisePrice());
        
        // N: SP1가
        createCell(row, 13, product.getSpecialPrice1());
        
        // O: SP2가
        createCell(row, 14, product.getSpecialPrice2());
        
        // P: PH가
        createCell(row, 15, product.getPhPrice());
        
        // Q: 프로모션가
        createCell(row, 16, product.getPromotionPrice());
        
        // R: 프로모션 진행여부
        createCell(row, 17, Boolean.TRUE.equals(product.getPromotion()) ? "Y" : "N");
        
        // S: 보조금 대상여부
        createCell(row, 18, Boolean.TRUE.equals(product.getCanSubsidy()) ? "Y" : "N");
        
        // 보청기 상세 정보가 있는 경우
        if (detail != null) {
            // T: 보증기간
            createCell(row, 19, detail.getWarrantyPeriod());
            
            // U: 상품 표준명
            createCell(row, 20, detail.getStandardName());
            
            // V: 보청기 타입 (ID를 텍스트 값으로 변환)
            String hearingAidTypeValue = null;
            if (detail.getHearingAidType() != null && !detail.getHearingAidType().isEmpty()) {
                try {
                    Long typeId = Long.parseLong(detail.getHearingAidType());
                    hearingAidTypeValue = productMapper.getHearingAidTypeValueById(typeId);
                } catch (NumberFormatException e) {
                    // ID가 아닌 경우 그대로 사용
                    hearingAidTypeValue = detail.getHearingAidType();
                }
            }
            createCell(row, 21, hearingAidTypeValue);
            
            // W: 보청기 형태
            String hearingAidShape = convertHearingAidTypeKorToShape(detail.getHearingAidTypeKor());
            createCell(row, 22, hearingAidShape);
            
            // X-AB: 보청기 출력 (5개 컬럼)
            writeHearingAidOutputs(row, detail.getHearingAidOutput());
            
            // AC: 충전 타입
            String chargingType = convertChargingTypeToExcel(detail.getChargingType());
            createCell(row, 28, chargingType);
            
            // AD: 배터리 (ID를 텍스트 값으로 변환)
            String batteryValue = null;
            if (detail.getBattery() != null && !detail.getBattery().isEmpty()) {
                try {
                    Long batteryId = Long.parseLong(detail.getBattery());
                    batteryValue = productMapper.getHearingAidBatteryValueById(batteryId);
                } catch (NumberFormatException e) {
                    // ID가 아닌 경우 그대로 사용
                    batteryValue = detail.getBattery();
                }
            }
            createCell(row, 29, batteryValue);
            
            // AE: 상품 단위
            createCell(row, 30, detail.getProductUnit());
        } else {
            // 보청기 상세 정보가 없는 경우 빈칸으로 채움
            for (int i = 19; i <= 30; i++) {
                createCell(row, i, "");
            }
        }
    }
    
    /**
     * 보청기 출력 ID를 엑셀 컬럼에 작성 (X-AB, 5개 컬럼)
     */
    private void writeHearingAidOutputs(Row row, String hearingAidOutput) {
        if (hearingAidOutput == null || hearingAidOutput.isEmpty()) {
            for (int i = 23; i <= 27; i++) {
                createCell(row, i, "");
            }
            return;
        }
        
        // '|'로 구분된 ID들을 출력 값으로 변환
        String[] outputIds = hearingAidOutput.split("\\|");
        for (int i = 0; i < 5; i++) {
            if (i < outputIds.length) {
                try {
                    Long outputId = Long.parseLong(outputIds[i]);
                    String outputValue = productMapper.getHearingAidOutputValueById(outputId);
                    createCell(row, 23 + i, outputValue);
                } catch (NumberFormatException e) {
                    createCell(row, 23 + i, "");
                }
            } else {
                createCell(row, 23 + i, "");
            }
        }
    }
    
    /**
     * 보청기 형태 코드를 엑셀 표시 값으로 변환
     */
    private String convertHearingAidTypeKorToShape(String typeKor) {
        if (typeKor == null) return "";
        
        switch (typeKor) {
            case "B":
                return "귓속형";
            case "C":
                return "귀걸이형";
            case "이어몰드":
                return "이어몰드";
            case "오픈형":
                return "오픈형";
            default:
                return typeKor;
        }
    }
    
    /**
     * 충전 타입 코드를 엑셀 표시 값으로 변환
     */
    private String convertChargingTypeToExcel(String chargingType) {
        if (chargingType == null) return "";
        
        switch (chargingType) {
            case "BA":
                return "배터리형";
            case "CH":
                return "충전형";
            default:
                return chargingType;
        }
    }
    
    /**
     * 셀 생성 헬퍼 메서드
     */
    private void createCell(Row row, int columnIndex, Object value) {
        Cell cell = row.createCell(columnIndex);
        
        if (value == null) {
            cell.setCellValue("");
        } else if (value instanceof Number) {
            cell.setCellValue(((Number) value).doubleValue());
        } else {
            cell.setCellValue(value.toString());
        }
    }
}