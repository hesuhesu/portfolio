package com.hanahearing.product.service;

import com.hanahearing.domain.*;
import com.hanahearing.product.mapper.ProductExcelUploaderMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductExcelUploaderService {

    private final ProductExcelUploaderMapper productExcelUploaderMapper;

    /**
     * 엑셀 파일 업로드 처리
     * @param file 업로드된 엑셀 파일
     * @return 처리 결과
     */
    @Transactional
    public Map<String, Object> uploadExcel(MultipartFile file) {
        Map<String, Object> result = new HashMap<>();
        List<String> errors = new ArrayList<>();
        
        // 파일 검증
        if (file == null || file.isEmpty()) {
            result.put("success", false);
            result.put("message", "파일이 없습니다.");
            return result;
        }
        
        String fileName = file.getOriginalFilename();
        if (!fileName.endsWith(".xlsx") && !fileName.endsWith(".xls")) {
            result.put("success", false);
            result.put("message", "엑셀 파일만 업로드 가능합니다.");
            return result;
        }
        
        try {
            // 엑셀 파일 읽기
            try (InputStream inputStream = file.getInputStream();
                 Workbook workbook = fileName.endsWith(".xlsx") ? 
                     new XSSFWorkbook(inputStream) : new HSSFWorkbook(inputStream)) {
                
                Sheet sheet = workbook.getSheetAt(0);
                
                // Skip header row (row 0), start from row 1
                int processedRows = 0;
                int insertedRows = 0;
                int updatedRows = 0;
                int errorRows = 0;
                
                for (int rowIndex = 1; rowIndex <= sheet.getLastRowNum(); rowIndex++) {
                    Row row = sheet.getRow(rowIndex);
                    if (row == null) {
                        log.debug("Skipping null row at index: {}", rowIndex);
                        continue;
                    }
                    
                    // 빈 행 체크 - 첫 번째 컬럼(PK)과 다섯 번째 컬럼(상품명)이 모두 비어있으면 스킵
                    String pkValue = getCellStringValue(row.getCell(0));
                    String productName = getCellStringValue(row.getCell(4));
                    if ((pkValue == null || pkValue.trim().isEmpty()) && 
                        (productName == null || productName.trim().isEmpty())) {
                        log.debug("Skipping empty row at index: {}", rowIndex);
                        continue;
                    }
                    
                    try {
                        boolean isUpdate = processRow(row);
                        processedRows++;
                        if (isUpdate) {
                            updatedRows++;
                            log.info("Row {}: Updated existing product", rowIndex);
                        } else {
                            insertedRows++;
                            log.info("Row {}: Inserted new product", rowIndex);
                        }
                    } catch (Exception e) {
                        log.error("Error processing row {}: {}", rowIndex, e.getMessage(), e);
                        errors.add("Row " + rowIndex + ": " + e.getMessage());
                        errorRows++;
                    }
                }
                
                log.info("Excel upload completed. Processed: {}, Inserted: {}, Updated: {}, Errors: {}", 
                    processedRows, insertedRows, updatedRows, errorRows);
                
                result.put("success", true);
                result.put("totalRows", processedRows + errorRows);
                result.put("processedRows", processedRows);
                result.put("insertedRows", insertedRows);
                result.put("updatedRows", updatedRows);
                result.put("errorRows", errorRows);
                if (!errors.isEmpty()) {
                    result.put("errors", errors);
                }
                
                return result;
            }
        } catch (IOException e) {
            log.error("Failed to read Excel file", e);
            result.put("success", false);
            result.put("message", "엑셀 파일 처리 실패: " + e.getMessage());
            return result;
        }
    }

    /**
     * 행 처리 - 새로운 테이블 구조에 맞춰 재구성
     * @param row 엑셀 행
     * @return true if update, false if insert
     */
    private boolean processRow(Row row) {
        // Column A (0): PK - for update/insert decision
        String pkValue = getCellStringValue(row.getCell(0));
        
        // Extract data from Excel row (31 columns total - A~AE)
        String category = getCellStringValue(row.getCell(1));          // B: 상품 분류
        String manufacturerName = getCellStringValue(row.getCell(2));  // C: 제조사명
        String platformName = getCellStringValue(row.getCell(3));      // D: 플랫폼명
        String productName = getCellStringValue(row.getCell(4));       // E: 상품명
        String productNameKor = getCellStringValue(row.getCell(5));    // F: 상품명(한글)
        String fullName = getCellStringValue(row.getCell(6));          // G: 풀네임
        String stdCode = getCellStringValue(row.getCell(7));           // H: 표준 코드
        String ownBrandStr = getCellStringValue(row.getCell(8));       // I: 자사제품 여부
        String taxTypeStr = getCellStringValue(row.getCell(9));        // J: 과세/영세
        String hqPriceStr = getCellStringValue(row.getCell(10));       // K: H본부가
        String sPriceStr = getCellStringValue(row.getCell(11));        // L: S지점가
        String gPriceStr = getCellStringValue(row.getCell(12));        // M: G지점가
        String sp1PriceStr = getCellStringValue(row.getCell(13));      // N: SP1가
        String sp2PriceStr = getCellStringValue(row.getCell(14));      // O: SP2가
        String phPriceStr = getCellStringValue(row.getCell(15));       // P: PH가
        String promotionPriceStr = getCellStringValue(row.getCell(16)); // Q: 프로모션가
        String promotionStr = getCellStringValue(row.getCell(17));     // R: 프로모션 진행여부
        String subsidyStr = getCellStringValue(row.getCell(18));       // S: 보조금 대상여부
        
        // Hearing aid specific fields
        String warrantyPeriodStr = getCellStringValue(row.getCell(19)); // T: 보증기간
        String standardName = getCellStringValue(row.getCell(20));      // U: 상품 표준명
        String hearingAidType = getCellStringValue(row.getCell(21));    // V: 보청기 타입
        String hearingAidShape = getCellStringValue(row.getCell(22));   // W: 보청기 형태
        
        // Hearing aid output (columns X-AB, 5 columns: 23-27)
        List<String> outputValues = new ArrayList<>();
        for (int i = 23; i <= 27; i++) {
            String output = getCellStringValue(row.getCell(i));
            if (output != null && !output.trim().isEmpty()) {
                outputValues.add(output.trim());
            }
        }
        
        String chargingType = getCellStringValue(row.getCell(28));     // AC: 충전 타입
        String battery = getCellStringValue(row.getCell(29));          // AD: 배터리
        String productUnit = getCellStringValue(row.getCell(30));      // AE: 상품 단위
        
        // Convert and validate data
        Long productId = null;
        if (pkValue != null && !pkValue.trim().isEmpty()) {
            try {
                productId = Long.parseLong(pkValue.trim());
            } catch (NumberFormatException e) {
                log.warn("Invalid PK value: {}", pkValue);
            }
        }
        
        // Lookup IDs - 새로운 테이블 구조에 맞춰 순서대로 처리
        Integer categoryId = findOrCreateCategoryId(category);
        Integer manufacturerId = findOrCreateManufacturerId(manufacturerName);
        Integer platformId = findOrCreatePlatformId(platformName, manufacturerId);
        
        // 보청기 타입 처리 - hearing_aid_type 테이블에서 조회/생성
        Long hearingAidTypeId = null;
        if (hearingAidType != null && !hearingAidType.trim().isEmpty()) {
            hearingAidTypeId = findOrCreateHearingAidTypeId(hearingAidType, manufacturerId);
        }
        
        // 보청기 출력 처리 - hearing_aid_output 테이블에서 조회/생성
        List<Long> hearingAidOutputIds = new ArrayList<>();
        for (String output : outputValues) {
            Long outputId = findOrCreateHearingAidOutputId(output, manufacturerId);
            if (outputId != null) {
                hearingAidOutputIds.add(outputId);
            }
        }
        
        // 보청기 배터리 처리 - hearing_aid_battery 테이블에서 조회/생성
        Long hearingAidBatteryId = findOrCreateHearingAidBatteryId(battery, manufacturerId);
        
        // Convert boolean fields
        Boolean ownBrand = convertToBoolean(ownBrandStr);
        Boolean isPromotion = convertToBoolean(promotionStr);
        Boolean canSubsidy = convertToBoolean(subsidyStr);
        
        // Convert tax type
        String taxType = convertTaxType(taxTypeStr);
        
        // Convert prices
        Long hqPrice = parsePriceValue(hqPriceStr);
        Long sPrice = parsePriceValue(sPriceStr);
        Long gPrice = parsePriceValue(gPriceStr);
        Long sp1Price = parsePriceValue(sp1PriceStr);
        Long sp2Price = parsePriceValue(sp2PriceStr);
        Long phPrice = parsePriceValue(phPriceStr);
        Long promotionPrice = parsePriceValue(promotionPriceStr);
        
        // Create Product object
        Product product = Product.builder()
                .productId(productId)
                .categoryId(categoryId)
                .manufacturerId(manufacturerId)
                .platformId(platformId)
                .productName(productName)
                .productCode(stdCode)
                .stdCode(stdCode)
                .productNameKor(productNameKor)
                .alias(fullName)
                .ownBrand(ownBrand)
                .taxType(taxType)
                .hqPrice(hqPrice)
                .phPrice(phPrice)
                .franchisePrice(gPrice)
                .newFranchisePrice(sPrice)
                .specialPrice1(sp1Price)
                .specialPrice2(sp2Price)
                .promotionPrice(promotionPrice)
                .promotion(isPromotion)
                .canSubsidy(canSubsidy)
                .available(true)  // Default to available
                .deleted(false)   // Default to not deleted
                .registrationDate(LocalDate.now())
                .updatedAt(LocalDate.now())
                .build();
        
        // Determine if this is an update or insert
        boolean isUpdate = false;
        if (productId != null && productExcelUploaderMapper.existsProductById(productId)) {
            // Update existing product
            productExcelUploaderMapper.updateProduct(product);
            isUpdate = true;
            log.debug("Updated product ID: {}", productId);
        } else {
            // Insert new product
            productExcelUploaderMapper.insertProduct(product);
            productId = product.getProductId();
            log.debug("Inserted new product ID: {}", productId);
        }
        
        // Create ProductHearingAidDetail object with new structure
        ProductHearingAidDetail hearingAidDetail = ProductHearingAidDetail.builder()
                .productId(productId)
                .standardName(standardName)
                .hearingAidType(hearingAidTypeId != null ? String.valueOf(hearingAidTypeId) : null)  // ID를 문자열로 저장
                .hearingAidTypeKor(convertHearingAidShape(hearingAidShape))
                .hearingAidOutput(String.join("|", hearingAidOutputIds.stream()
                    .map(String::valueOf).toArray(String[]::new)))  // ID들을 | 로 연결
                .chargingType(convertChargingType(chargingType))
                .battery(hearingAidBatteryId != null ? String.valueOf(hearingAidBatteryId) : null)  // ID를 문자열로 저장
                .warrantyPeriod(parseIntValue(warrantyPeriodStr))
                .productUnit(productUnit)
                .build();
        
        // Insert or update product hearing aid detail if category is hearing aid
        if (isHearingAidCategory(categoryId)) {
            insertOrUpdateProductHearingAidDetail(productId, hearingAidDetail);
        }
        
        return isUpdate;
    }
    
    /**
     * 보청기 카테고리인지 확인
     */
    private boolean isHearingAidCategory(Integer categoryId) {
        return categoryId != null && categoryId == 1;
    }
    
    /**
     * 카테고리 ID를 찾거나 새로 생성
     */
    private Integer findOrCreateCategoryId(String categoryName) {
        if (categoryName == null || categoryName.trim().isEmpty()) {
            return 1; // 기본 카테고리 ID
        }
        
        Integer existingId = productExcelUploaderMapper.findCategoryIdByName(categoryName);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 카테고리 생성
        try {
            ProductCategory category = new ProductCategory();
            category.setCategoryName(categoryName);
            category.setCategoryCode(null); // 엑셀에서 자동 생성된 항목임을 표시
            category.setIsDeleted(false);
            
            productExcelUploaderMapper.insertProductCategory(category);
            log.info("Created new category: {} with ID: {}", categoryName, category.getProductCategoryId());
            return category.getProductCategoryId();
            
        } catch (Exception e) {
            log.error("Failed to create category: {}", categoryName, e);
            throw new RuntimeException("Failed to create category: " + categoryName, e);
        }
    }
    
    /**
     * 제조사 ID를 찾거나 새로 생성
     */
    private Integer findOrCreateManufacturerId(String manufacturerName) {
        if (manufacturerName == null || manufacturerName.trim().isEmpty()) {
            return 1; // 기본 'BELTONE' 제조사 ID
        }
        
        Integer existingId = productExcelUploaderMapper.findManufacturerIdByName(manufacturerName);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 제조사 생성
        try {
            Manufacturer manufacturer = Manufacturer.builder()
                .manufacturerName(manufacturerName)
                .isDeleted(false)
                .build();
            
            productExcelUploaderMapper.insertManufacturer(manufacturer);
            log.info("Created new manufacturer: {} with ID: {}", manufacturerName, manufacturer.getManufacturerId());
            return manufacturer.getManufacturerId();
            
        } catch (Exception e) {
            log.error("Failed to create manufacturer: {}", manufacturerName, e);
            throw new RuntimeException("Failed to create manufacturer: " + manufacturerName, e);
        }
    }
    
    /**
     * 플랫폼 ID를 찾거나 새로 생성
     */
    private Integer findOrCreatePlatformId(String platformName, Integer manufacturerId) {
        if (platformName == null || platformName.trim().isEmpty()) {
            platformName = "기타"; // 기본 '기타 플랫폼' 이름 설정
        }
        
        Integer existingId = productExcelUploaderMapper.findPlatformIdByName(platformName);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 플랫폼 생성
        try {
            Platform platform = Platform.builder()
                .platformName(platformName)
                .manufacturerId(manufacturerId != null ? manufacturerId : 10) // 제조사 ID 필수
                .isDeleted(false)
                .build();
            
            productExcelUploaderMapper.insertPlatform(platform);
            log.info("Created new platform: {} with ID: {}", platformName, platform.getPlatformId());
            return platform.getPlatformId();
            
        } catch (Exception e) {
            log.error("Failed to create platform: {}", platformName, e);
            throw new RuntimeException("Failed to create platform: " + platformName, e);
        }
    }
    
    /**
     * 보청기 타입 ID를 찾거나 새로 생성
     */
    private Long findOrCreateHearingAidTypeId(String typeValue, Integer manufacturerId) {
        if (typeValue == null || typeValue.trim().isEmpty()) {
            return null;
        }
        
        Long existingId = productExcelUploaderMapper.findHearingAidTypeIdByValue(typeValue, manufacturerId);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 보청기 타입 생성
        com.hanahearing.domain.HearingAidType hearingAidType = com.hanahearing.domain.HearingAidType.builder()
            .manufacturerId(manufacturerId)
            .typeValue(typeValue)
            .categoryCode("")
            .isDeleted(false)
            .createdAt(LocalDate.now())
            .updatedAt(LocalDate.now())
            .build();
            
        productExcelUploaderMapper.insertHearingAidType(hearingAidType);
        log.debug("Created new hearing aid type: {} with ID: {}", typeValue, hearingAidType.getHearingAidTypeId());
        return hearingAidType.getHearingAidTypeId();
    }
    
    /**
     * 보청기 출력 ID를 찾거나 새로 생성
     */
    private Long findOrCreateHearingAidOutputId(String outputValue, Integer manufacturerId) {
        if (outputValue == null || outputValue.trim().isEmpty()) {
            return null;
        }
        
        Long existingId = productExcelUploaderMapper.findHearingAidOutputIdByValue(outputValue, manufacturerId);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 보청기 출력 생성
        com.hanahearing.domain.HearingAidOutput hearingAidOutput = com.hanahearing.domain.HearingAidOutput.builder()
            .manufacturerId(manufacturerId)
            .outputValue(outputValue)
            .categoryCode("")
            .isDeleted(false)
            .createdAt(LocalDate.now())
            .updatedAt(LocalDate.now())
            .build();
            
        productExcelUploaderMapper.insertHearingAidOutput(hearingAidOutput);
        log.debug("Created new hearing aid output: {} with ID: {}", outputValue, hearingAidOutput.getHearingAidOutputId());
        return hearingAidOutput.getHearingAidOutputId();
    }
    
    /**
     * 보청기 배터리 ID를 찾거나 새로 생성
     */
    private Long findOrCreateHearingAidBatteryId(String batteryValue, Integer manufacturerId) {
        if (batteryValue == null || batteryValue.trim().isEmpty()) {
            return null;
        }
        
        Long existingId = productExcelUploaderMapper.findHearingAidBatteryIdByValue(batteryValue, manufacturerId);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 보청기 배터리 생성
        HearingAidBattery hearingAidBattery = HearingAidBattery.builder()
            .manufacturerId(manufacturerId)
            .batteryValue(batteryValue)
            .categoryCode("")
            .isDeleted(false)
            .createdAt(LocalDate.now())
            .updatedAt(LocalDate.now())
            .build();
            
        productExcelUploaderMapper.insertHearingAidBattery(hearingAidBattery);
        log.debug("Created new hearing aid battery: {} with ID: {}", batteryValue, hearingAidBattery.getHearingAidBatteryId());
        return hearingAidBattery.getHearingAidBatteryId();
    }

    private void insertOrUpdateProductHearingAidDetail(Long productId, ProductHearingAidDetail detail) {
        if (productExcelUploaderMapper.existsProductHearingAidDetailByProductId(productId)) {
            productExcelUploaderMapper.updateProductHearingAidDetail(detail);
            log.debug("Updated hearing aid detail for product ID: {}", productId);
        } else {
            productExcelUploaderMapper.insertProductHearingAidDetail(detail);
            log.debug("Inserted hearing aid detail for product ID: {}", productId);
        }
    }

    private String getCellStringValue(Cell cell) {
        if (cell == null) {
            return "";  // null 대신 빈 문자열 반환
        }
        
        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue();
            case NUMERIC:
                if (DateUtil.isCellDateFormatted(cell)) {
                    return cell.getDateCellValue().toString();
                } else {
                    // Remove decimal point for whole numbers
                    double numericValue = cell.getNumericCellValue();
                    if (numericValue == Math.floor(numericValue)) {
                        return String.valueOf((long) numericValue);
                    } else {
                        return String.valueOf(numericValue);
                    }
                }
            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());
            case FORMULA:
                try {
                    return cell.getStringCellValue();
                } catch (Exception e) {
                    return String.valueOf(cell.getNumericCellValue());
                }
            case BLANK:
                return "";
            default:
                return "";
        }
    }

    private Boolean convertToBoolean(String value) {
        if (value == null || value.trim().isEmpty()) {
            return false;
        }
        String val = value.trim().toUpperCase();
        return "Y".equals(val) || "YES".equals(val) || "예".equals(val) || "TRUE".equals(val);
    }

    private String convertTaxType(String value) {
        if (value == null || value.trim().isEmpty()) {
            return "T";  // Default to taxable
        }
        String val = value.trim();
        if (val.contains("영세")) {
            return "Z";
        } else if (val.contains("과세")) {
            return "T";
        }
        return "T";  // Default to taxable
    }

    private String convertHearingAidShape(String value) {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        String val = value.trim();
        if (val.contains("귓속형") || val.equals("B")) {
            return "B";
        } else if (val.contains("귀걸이형") || val.equals("C")) {
            return "C";
        } else if (val.contains("이어몰드") || val.equals("이어몰드")) {
            return "이어몰드";
        } else if (val.contains("오픈형")) {
            return "오픈형";
        }
        return val;  // Return as-is if not recognized
    }

    private String convertChargingType(String value) {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        String val = value.trim();
        if (val.contains("배터리")) {
            return "BA";
        } else if (val.contains("충전")) {
            return "CH";
        }
        return val;  // Return as-is if not recognized
    }

    private Long parsePriceValue(String value) {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            // Remove currency symbols, commas, and spaces
            String cleaned = value.replaceAll("[₩,\\s원]", "").trim();
            if (cleaned.isEmpty()) {
                return null;
            }
            return Long.parseLong(cleaned);
        } catch (NumberFormatException e) {
            log.warn("Failed to parse price value: {}", value);
            return null;
        }
    }

    private Integer parseIntValue(String value) {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException e) {
            log.warn("Failed to parse integer value: {}", value);
            return null;
        }
    }
}