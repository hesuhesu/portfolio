package com.hanahearing.product.service;

import com.hanahearing.domain.*;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.DuplicateDataException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.product.mapper.ProductExcelUploaderTestMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.exception.ExceptionUtils;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.postgresql.util.PSQLException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * 테스트용 상품 엑셀 업로드 서비스
 * _test 테이블을 사용하는 테스트 전용 서비스
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class ProductExcelUploaderTestService {

    private final ProductExcelUploaderTestMapper productExcelUploaderTestMapper;

    /**
     * 엑셀 파일 업로드 처리 (테스트용)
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
                
                // 중복 체크를 위한 Set (B|C|D|E 조합)
                Set<String> processedCombinations = new HashSet<>();
                Map<String, Integer> duplicateMap = new HashMap<>(); // 중복 발견 시 원본 행 번호 저장
                List<String> duplicateDetails = new ArrayList<>(); // 중복 상세 정보
                
                // Skip header row (row 0), start from row 1
                int processedRows = 0;
                int insertedRows = 0;
                int updatedRows = 0;
                int errorRows = 0;
                int duplicateRows = 0;
                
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
                    
                    // B, C, D, E 열 값 가져오기 (중복 체크용)
                    String manufacturerName = getCellStringValue(row.getCell(1));  // B열: 제조사
                    String categoryName = getCellStringValue(row.getCell(2));      // C열: 대분류
                    String platformName = getCellStringValue(row.getCell(3));      // D열: 소분류
                    // productName은 이미 위에서 가져옴 (E열)
                    
                    // 중복 체크를 위한 키 생성 (B|C|D|E 조합)
                    String combinationKey = String.format("%s|%s|%s|%s", 
                        manufacturerName != null ? manufacturerName.trim() : "",
                        categoryName != null ? categoryName.trim() : "",
                        platformName != null ? platformName.trim() : "",
                        productName != null ? productName.trim() : ""
                    );
                    
                    // 중복 체크
                    if (processedCombinations.contains(combinationKey)) {
                        // 중복 발견 - 건너뛰기
                        duplicateRows++;
                        Integer originalRow = duplicateMap.get(combinationKey);
                        String duplicateInfo = String.format("Row %d is duplicate of row %d: [%s, %s, %s, %s]", 
                            rowIndex + 1, originalRow != null ? originalRow : "unknown",
                            manufacturerName, categoryName, platformName, productName);
                        duplicateDetails.add(duplicateInfo);
                        log.warn("Duplicate found - {}", duplicateInfo);
                        continue;
                    }
                    
                    // 새로운 조합 추가
                    processedCombinations.add(combinationKey);
                    duplicateMap.put(combinationKey, rowIndex + 1); // 엑셀 행 번호 (1-based)
                    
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
                
                log.info("Excel upload completed. Processed: {}, Inserted: {}, Updated: {}, Errors: {}, Duplicates: {}", 
                    processedRows, insertedRows, updatedRows, errorRows, duplicateRows);
                
                result.put("success", true);
                result.put("totalRows", processedRows + errorRows + duplicateRows);
                result.put("processedRows", processedRows);
                result.put("insertedRows", insertedRows);
                result.put("updatedRows", updatedRows);
                result.put("errorRows", errorRows);
                result.put("duplicateRows", duplicateRows);
                if (!errors.isEmpty()) {
                    result.put("errors", errors);
                }
                if (!duplicateDetails.isEmpty()) {
                    result.put("duplicates", duplicateDetails);
                    log.info("Total {} duplicate rows found and skipped", duplicateRows);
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
     * 행 처리
     * @param row 엑셀 행
     * @return true if update, false if insert
     */
    private boolean processRow(Row row) {
        // Column A (0): PK - for update/insert decision
        String pkValue = getCellStringValue(row.getCell(0));
        
        // Extract data from Excel row (31 columns total)
        String category = getCellStringValue(row.getCell(1));          // 상품 분류
        String manufacturerName = getCellStringValue(row.getCell(2));  // 제조사명
        String platformName = getCellStringValue(row.getCell(3));      // 플랫폼명
        String productName = getCellStringValue(row.getCell(4));       // 상품명
        String productNameKor = getCellStringValue(row.getCell(5));    // 상품명(한글)
        String fullName = getCellStringValue(row.getCell(6));          // 풀네임
        String stdCode = getCellStringValue(row.getCell(7));           // 표준 코드
        String ownBrandStr = getCellStringValue(row.getCell(8));       // 자사제품 여부
        String taxTypeStr = getCellStringValue(row.getCell(9));        // 과세/영세
        String hqPriceStr = getCellStringValue(row.getCell(10));       // H본부가
        String sPriceStr = getCellStringValue(row.getCell(11));        // S지점가
        String gPriceStr = getCellStringValue(row.getCell(12));        // G지점가
        String sp1PriceStr = getCellStringValue(row.getCell(13));      // SP1가
        String sp2PriceStr = getCellStringValue(row.getCell(14));      // SP2가
        String phPriceStr = getCellStringValue(row.getCell(15));       // PH가
        String promotionPriceStr = getCellStringValue(row.getCell(16)); // 프로모션가
        String promotionStr = getCellStringValue(row.getCell(17));     // 프로모션 진행여부
        String subsidyStr = getCellStringValue(row.getCell(18));       // 보조금 대상여부
        
        // Hearing aid specific fields
        String warrantyPeriodStr = getCellStringValue(row.getCell(19)); // 보증기간
        String standardName = getCellStringValue(row.getCell(20));      // 상품 표준명
        String hearingAidType = getCellStringValue(row.getCell(21));    // 보청기 타입
        String hearingAidShape = getCellStringValue(row.getCell(22));   // 보청기 형태
        
        // Hearing aid output (columns X-AB, 5 columns: 23-27)
        List<String> outputValues = new ArrayList<>();
        for (int i = 23; i <= 27; i++) {
            String output = getCellStringValue(row.getCell(i));
            if (output != null && !output.trim().isEmpty()) {
                outputValues.add(output.trim());
            }
        }
        
        String chargingType = getCellStringValue(row.getCell(28));     // 충전 타입
        String battery = getCellStringValue(row.getCell(29));          // 배터리
        String productUnit = getCellStringValue(row.getCell(30));      // 상품 단위
        
        // Convert and validate data
        Long productId = null;
        if (pkValue != null && !pkValue.trim().isEmpty()) {
            try {
                productId = Long.parseLong(pkValue.trim());
            } catch (NumberFormatException e) {
                log.warn("Invalid PK value: {}", pkValue);
            }
        }
        
        // Lookup IDs using test mapper, create if not found - 새로운 테이블 구조에 맞춰 순서대로 처리
        Integer categoryId = findOrCreateCategoryId(category);
        Integer manufacturerId = findOrCreateManufacturerId(manufacturerName);
        Integer platformId = findOrCreatePlatformId(platformName, manufacturerId);
        
        // 보청기 타입 처리 - hearing_aid_type_test 테이블에서 조회/생성
        Long hearingAidTypeId = null;
        if (hearingAidType != null && !hearingAidType.trim().isEmpty()) {
            hearingAidTypeId = findOrCreateHearingAidTypeId(hearingAidType, manufacturerId);
        }
        
        // 보청기 출력 처리 - hearing_aid_output_test 테이블에서 조회/생성
        List<Long> hearingAidOutputIds = new ArrayList<>();
        for (String output : outputValues) {
            Long outputId = findOrCreateHearingAidOutputId(output, manufacturerId);
            if (outputId != null) {
                hearingAidOutputIds.add(outputId);
            }
        }
        
        // 보청기 배터리 처리 - hearing_aid_battery_test 테이블에서 조회/생성
        Long hearingAidBatteryId = findOrCreateHearingAidBatteryId(battery, manufacturerId);
        
        // 이어몰드 제품 여부 확인
        boolean isEarMold = isEarMoldProduct(categoryId, category, hearingAidShape);
        log.debug("Product {} - Category: {}, IsEarMold: {}", productName, category, isEarMold);
        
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
                .categoryId(categoryId)  // Now guaranteed to have valid ID from findOrCreate methods
                .manufacturerId(manufacturerId)
                .platformId(platformId)
                .productName(productName)
                .productCode(stdCode)  // Use standard code as product code
                .stdCode(stdCode)
                .productNameKor(productNameKor)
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
        if (productId != null && productExcelUploaderTestMapper.existsProductById(productId)) {
            // Update existing product
            productExcelUploaderTestMapper.updateProduct(product);
            isUpdate = true;
            log.debug("Updated product ID: {}", productId);
        } else {
            // Insert new product
            productExcelUploaderTestMapper.insertProduct(product);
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
                .description(null) // 엑셀에서 매핑할 컬럼이 없으므로 null
                .spec(null)        // 엑셀에서 매핑할 컬럼이 없으므로 null  
                .manual(null)      // 엑셀에서 매핑할 컬럼이 없으므로 null
                .channel(null)     // 엑셀에서 매핑할 컬럼이 없으므로 null
                .build();
        
        // Insert or update product hearing aid detail if category is hearing aid or ear mold
        if (categoryId != null && (categoryId == 1 || isEarMold)) { // Hearing aid category (1) or ear mold product
            // 이어몰드 제품인 경우 특별한 타입 설정
            if (isEarMold && hearingAidDetail.getHearingAidTypeKor() == null) {
                hearingAidDetail.setHearingAidTypeKor("이어몰드");
            }
            insertOrUpdateProductHearingAidDetail(productId, hearingAidDetail);
        }
        
        return isUpdate;
    }

    private void insertOrUpdateProductHearingAidDetail(Long productId, ProductHearingAidDetail detail) {
        if (productExcelUploaderTestMapper.existsProductHearingAidDetailByProductId(productId)) {
            productExcelUploaderTestMapper.updateProductHearingAidDetail(detail);
            log.debug("Updated hearing aid detail for product ID: {}", productId);
        } else {
            productExcelUploaderTestMapper.insertProductHearingAidDetail(detail);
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

    /**
     * 이어몰드 제품 여부 확인
     * @param categoryId 카테고리 ID
     * @param categoryName 카테고리 이름
     * @param hearingAidShape 보청기 형태
     * @return 이어몰드 제품 여부
     */
    private boolean isEarMoldProduct(Integer categoryId, String categoryName, String hearingAidShape) {
        if (categoryId == 5) {
            return true;
        }
        
        // 카테고리 이름으로 체크
        if (categoryName != null && categoryName.contains("이어몰드")) {
            return true;
        }
        
        // 보청기 형태로 체크
        if (hearingAidShape != null && hearingAidShape.contains("이어몰드")) {
            return true;
        }
        
        return false;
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
    
    /**
     * 카테고리 ID를 찾거나 새로 생성
     * 기존 ProductTreeService.insertProductCategory 패턴 적용
     */
    @Transactional
    Integer findOrCreateCategoryId(String categoryName) {
        if (categoryName == null || categoryName.trim().isEmpty()) {
            return 1; // 기본 보청기 카테고리 ID
        }
        
        Integer existingId = productExcelUploaderTestMapper.findCategoryIdByName(categoryName);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 카테고리 생성 - 기존 패턴과 동일한 예외 처리 적용
        try {
            ProductCategory category = new ProductCategory();
            category.setCategoryName(categoryName);
            category.setCategoryCode(""); // 엑셀에서 자동 생성된 항목임을 표시
            
            productExcelUploaderTestMapper.insertProductCategory(category);
            log.info("Created new category: {} with ID: {}", categoryName, category.getProductCategoryId());
            return category.getProductCategoryId();
            
        } catch (DataIntegrityViolationException e) {
            Throwable cause = ExceptionUtils.getRootCause(e);
            if (cause instanceof PSQLException psqlEx) {
                String code = psqlEx.getSQLState();
                switch (code) {
                    case "23505" -> {
                        // 중복 데이터 - 다시 조회해서 반환
                        log.warn("Duplicate category detected, retrying lookup: {}", categoryName);
                        Integer retryId = productExcelUploaderTestMapper.findCategoryIdByName(categoryName);
                        if (retryId != null) {
                            return retryId;
                        }
                        throw new RuntimeException("Failed to find or create category: " + categoryName);
                    }
                    case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);
                    case "23502" -> throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);
                    case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);
                }
            }
            log.error("Failed to create category: {}", categoryName, e);
            throw new RuntimeException("Failed to create category: " + categoryName, e);
        }
    }
    
    /**
     * 보청기 배터리 ID를 찾거나 새로 생성
     */
    @Transactional
    Long findOrCreateHearingAidBatteryId(String batteryValue, Integer manufacturerId) {
        if (batteryValue == null || batteryValue.trim().isEmpty()) {
            return null;
        }
        
        Long existingId = productExcelUploaderTestMapper.findHearingAidBatteryIdByValue(batteryValue, manufacturerId);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 보청기 배터리 생성
        try {
            HearingAidBattery hearingAidBattery = HearingAidBattery.builder()
                .manufacturerId(manufacturerId)
                .batteryValue(batteryValue)
                .categoryCode("")
                .isDeleted(false)
                .createdAt(LocalDate.now())
                .updatedAt(LocalDate.now())
                .build();
                
            productExcelUploaderTestMapper.insertHearingAidBattery(hearingAidBattery);
            log.info("Created new hearing aid battery: {} with ID: {} for manufacturer: {}", 
                    batteryValue, hearingAidBattery.getHearingAidBatteryId(), manufacturerId);
            return hearingAidBattery.getHearingAidBatteryId();
            
        } catch (DataIntegrityViolationException e) {
            Throwable cause = ExceptionUtils.getRootCause(e);
            if (cause instanceof PSQLException psqlEx) {
                String code = psqlEx.getSQLState();
                if ("23505".equals(code)) {
                    // 중복 데이터 - 다시 조회해서 반환
                    log.warn("Duplicate hearing aid battery detected, retrying lookup: {}", batteryValue);
                    Long retryId = productExcelUploaderTestMapper.findHearingAidBatteryIdByValue(batteryValue, manufacturerId);
                    if (retryId != null) {
                        return retryId;
                    }
                }
            }
            log.error("Failed to create hearing aid battery: {}", batteryValue, e);
            throw new RuntimeException("Failed to create hearing aid battery: " + batteryValue, e);
        }
    }
    
    /**
     * 제조사 ID를 찾거나 새로 생성
     * 기존 ProductTreeService.insertManufacturer 패턴 적용
     */
    @Transactional
    Integer findOrCreateManufacturerId(String manufacturerName) {
        if (manufacturerName == null || manufacturerName.trim().isEmpty()) {
            return 1; // 기본 'BELTONE' 제조사 ID
        }
        
        Integer existingId = productExcelUploaderTestMapper.findManufacturerIdByName(manufacturerName);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 제조사 생성 - 기존 패턴과 동일한 예외 처리 적용
        try {
            Manufacturer manufacturer = Manufacturer.builder()
                    .manufacturerName(manufacturerName)
                    .categoryCode("") // 엑셀에서 자동 생성된 항목임을 표시
                    .build();
            
            productExcelUploaderTestMapper.insertManufacturer(manufacturer);
            log.info("Created new manufacturer: {} with ID: {}", manufacturerName, manufacturer.getManufacturerId());
            return manufacturer.getManufacturerId();
            
        } catch (DataIntegrityViolationException e) {
            Throwable cause = ExceptionUtils.getRootCause(e);
            if (cause instanceof PSQLException psqlEx) {
                String code = psqlEx.getSQLState();
                switch (code) {
                    case "23505" -> {
                        // 중복 데이터 - 다시 조회해서 반환
                        log.warn("Duplicate manufacturer detected, retrying lookup: {}", manufacturerName);
                        Integer retryId = productExcelUploaderTestMapper.findManufacturerIdByName(manufacturerName);
                        if (retryId != null) {
                            return retryId;
                        }
                        throw new RuntimeException("Failed to find or create manufacturer: " + manufacturerName);
                    }
                    case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);
                    case "23502" -> throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);
                    case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);
                }
            }
            log.error("Failed to create manufacturer: {}", manufacturerName, e);
            throw new RuntimeException("Failed to create manufacturer: " + manufacturerName, e);
        }
    }
    
    /**
     * 플랫폼 ID를 찾거나 새로 생성
     * 기존 ProductTreeService.insertPlatform 패턴 적용
     */
    @Transactional
    Integer findOrCreatePlatformId(String platformName, Integer manufacturerId) {
        if (platformName == null || platformName.trim().isEmpty()) {
            platformName = "기타"; // 기본 '기타 플랫폼' ID
        }
        
        Integer existingId = productExcelUploaderTestMapper.findPlatformIdByName(platformName);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 플랫폼 생성 - 기존 패턴과 동일한 예외 처리 적용
        try {
            Platform platform = Platform.builder()
                    .platformName(platformName)
                    .manufacturerId(manufacturerId) // 제조사 ID 필수
                    .categoryCode("") // 엑셀에서 자동 생성된 항목임을 표시
                    .canSubsidy(false) // 기본값: 보조금 불가
                    .isDeleted(false)
                    .build();
            
            productExcelUploaderTestMapper.insertPlatform(platform);
            log.info("Created new platform: {} with ID: {} for manufacturer: {}", 
                    platformName, platform.getPlatformId(), manufacturerId);
            return platform.getPlatformId();
            
        } catch (DataIntegrityViolationException e) {
            Throwable cause = ExceptionUtils.getRootCause(e);
            if (cause instanceof PSQLException psqlEx) {
                String code = psqlEx.getSQLState();
                switch (code) {
                    case "23505" -> {
                        // 중복 데이터 - 다시 조회해서 반환
                        log.warn("Duplicate platform detected, retrying lookup: {}", platformName);
                        Integer retryId = productExcelUploaderTestMapper.findPlatformIdByName(platformName);
                        if (retryId != null) {
                            return retryId;
                        }
                        throw new RuntimeException("Failed to find or create platform: " + platformName);
                    }
                    case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);
                    case "23502" -> throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);
                    case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);
                }
            }
            log.error("Failed to create platform: {}", platformName, e);
            throw new RuntimeException("Failed to create platform: " + platformName, e);
        }
    }
    
    /**
     * 보청기 타입 ID를 찾거나 새로 생성
     */
    @Transactional
    Long findOrCreateHearingAidTypeId(String typeValue, Integer manufacturerId) {
        if (typeValue == null || typeValue.trim().isEmpty()) {
            return null;
        }
        
        Long existingId = productExcelUploaderTestMapper.findHearingAidTypeIdByValue(typeValue, manufacturerId);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 보청기 타입 생성 - 기존 패턴과 동일한 예외 처리 적용
        try {
            com.hanahearing.domain.HearingAidType hearingAidType = com.hanahearing.domain.HearingAidType.builder()
                .manufacturerId(manufacturerId)
                .typeValue(typeValue)
                .categoryCode("")
                .isDeleted(false)
                .createdAt(LocalDate.now())
                .updatedAt(LocalDate.now())
                .build();
                
            productExcelUploaderTestMapper.insertHearingAidType(hearingAidType);
            log.info("Created new hearing aid type: {} with ID: {} for manufacturer: {}", 
                    typeValue, hearingAidType.getHearingAidTypeId(), manufacturerId);
            return hearingAidType.getHearingAidTypeId();
            
        } catch (DataIntegrityViolationException e) {
            Throwable cause = ExceptionUtils.getRootCause(e);
            if (cause instanceof PSQLException psqlEx) {
                String code = psqlEx.getSQLState();
                switch (code) {
                    case "23505" -> {
                        // 중복 데이터 - 다시 조회해서 반환
                        log.warn("Duplicate hearing aid type detected, retrying lookup: {}", typeValue);
                        Long retryId = productExcelUploaderTestMapper.findHearingAidTypeIdByValue(typeValue, manufacturerId);
                        return retryId;
                    }
                    case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);
                    case "23502" -> throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);
                    case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);
                }
            }
            log.error("Failed to create hearing aid type: {}", typeValue, e);
            throw new RuntimeException("Failed to create hearing aid type: " + typeValue, e);
        }
    }
    
    /**
     * 보청기 출력 ID를 찾거나 새로 생성
     */
    @Transactional
    Long findOrCreateHearingAidOutputId(String outputValue, Integer manufacturerId) {
        if (outputValue == null || outputValue.trim().isEmpty()) {
            return null;
        }
        
        Long existingId = productExcelUploaderTestMapper.findHearingAidOutputIdByValue(outputValue, manufacturerId);
        if (existingId != null) {
            return existingId;
        }
        
        // 새 보청기 출력 생성 - 기존 패턴과 동일한 예외 처리 적용
        try {
            com.hanahearing.domain.HearingAidOutput hearingAidOutput = com.hanahearing.domain.HearingAidOutput.builder()
                .manufacturerId(manufacturerId)
                .outputValue(outputValue)
                .categoryCode("")
                .isDeleted(false)
                .createdAt(LocalDate.now())
                .updatedAt(LocalDate.now())
                .build();
                
            productExcelUploaderTestMapper.insertHearingAidOutput(hearingAidOutput);
            log.info("Created new hearing aid output: {} with ID: {} for manufacturer: {}", 
                    outputValue, hearingAidOutput.getHearingAidOutputId(), manufacturerId);
            return hearingAidOutput.getHearingAidOutputId();
            
        } catch (DataIntegrityViolationException e) {
            Throwable cause = ExceptionUtils.getRootCause(e);
            if (cause instanceof PSQLException psqlEx) {
                String code = psqlEx.getSQLState();
                switch (code) {
                    case "23505" -> {
                        // 중복 데이터 - 다시 조회해서 반환
                        log.warn("Duplicate hearing aid output detected, retrying lookup: {}", outputValue);
                        Long retryId = productExcelUploaderTestMapper.findHearingAidOutputIdByValue(outputValue, manufacturerId);
                        return retryId;
                    }
                    case "23503" -> throw new CommonException(ExceptionCode.INVALID_FOREIGN_KEY);
                    case "23502" -> throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);
                    case "23514" -> throw new CommonException(ExceptionCode.INVALID_VALUE);
                }
            }
            log.error("Failed to create hearing aid output: {}", outputValue, e);
            throw new RuntimeException("Failed to create hearing aid output: " + outputValue, e);
        }
    }
}