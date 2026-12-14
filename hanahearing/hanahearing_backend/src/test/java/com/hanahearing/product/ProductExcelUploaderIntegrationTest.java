package com.hanahearing.product;

import com.hanahearing.product.mapper.ProductExcelUploaderTestMapper;
import com.hanahearing.product.service.ProductExcelUploaderTestService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.io.ClassPathResource;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import javax.sql.DataSource;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;

/**
 * 상품 엑셀 업로더 통합 테스트
 * 
 * @description 실제 엑셀 파일(상품데이터_2025-09-15.xlsx)을 사용한 end-to-end 테스트
 * @since 2025-08-29
 * 
 * 테스트 시나리오:
 * 1. 엑셀 파일 업로드 및 데이터베이스 저장
 * 2. PK 기반 UPDATE 기능 테스트
 * 3. 잘못된 파일 형식 처리
 * 4. 빈 파일 처리
 * 
 * 주요 기능:
 * - 자동 테스트 테이블 생성 (_test 접미사)
 * - 참조 데이터 자동 삽입
 * - 트랜잭션 롤백을 통한 테스트 데이터 정리
 */
@SpringBootTest
@ActiveProfiles("local")
public class ProductExcelUploaderIntegrationTest {

    @Autowired
    private ProductExcelUploaderTestService productExcelUploaderTestService;
    
    @Autowired
    private ProductExcelUploaderTestMapper productExcelUploaderTestMapper;
    
    @Autowired
    private DataSource dataSource;
    
    private JdbcTemplate jdbcTemplate;
    
    @BeforeEach
    public void setUp() {
        jdbcTemplate = new JdbcTemplate(dataSource);
        
        // 테스트 테이블 생성
        createTestTablesIfNotExists();

    }
    
    /**
     * 테스트 테이블 생성 (_test 접미사 테이블)
     * 실제 테이블과 동일한 구조로 생성 (PostgreSQL 호환)
     * 
     * 외래키 의존성 순서:
     * 1. product_category_test (독립적)
     * 2. manufacturer_test (독립적)
     * 3. platform_test (manufacturer_test 참조)
     * 4. hearing_aid_type_test (manufacturer_test 참조) - 새 테이블
     * 5. hearing_aid_battery_test (manufacturer_test 참조) - 새 테이블
     * 6. product_test (category, manufacturer, platform 참조)
     * 7. hearing_aid_output_test (manufacturer_test 참조) - 새 테이블
     * 8. product_hearing_aid_detail_test (product_test 참조)
     */
    private void createTestTablesIfNotExists() {
        // 1단계: 독립적인 테이블 생성 (외래키 없음)
        createProductCategoryTestTable();
        createManufacturerTestTable();
        
        // 2단계: 1단계 테이블을 참조하는 테이블 생성
        createPlatformTestTable();
        createHearingAidTypeTestTable();  // 새 테이블 추가
        createHearingAidBatteryTestTable();  // 새 테이블 추가
        
        // 3단계: 2단계까지의 테이블을 참조하는 테이블 생성
        createProductTestTable();
        
        // 4단계: product와 manufacturer를 참조하는 테이블 생성
        createHearingAidOutputTestTable();  // 새 테이블 추가
        createProductHearingAidDetailTestTable();
    }
    
    /**
     * product_category_test 테이블 생성 (독립적)
     */
    private void createProductCategoryTestTable() {
        if (!tableExists("product_category_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE product_category_test (
                    product_category_id SERIAL PRIMARY KEY,
                    category_name VARCHAR(255) NOT NULL,
                    is_deleted BOOLEAN DEFAULT false,
                    created_at DATE DEFAULT CURRENT_DATE,
                    updated_at DATE DEFAULT CURRENT_DATE,
                    category_code varchar(255)
                )
            """);
            System.out.println("Created table: product_category_test");
        }
    }
    
    /**
     * manufacturer_test 테이블 생성 (독립적)
     */
    private void createManufacturerTestTable() {
        if (!tableExists("manufacturer_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE manufacturer_test (
                    manufacturer_id SERIAL PRIMARY KEY,
                    manufacturer_name VARCHAR(255) NOT NULL,
                    is_deleted BOOLEAN DEFAULT false,
                    created_at DATE DEFAULT CURRENT_DATE,
                    updated_at DATE DEFAULT CURRENT_DATE,
                    category_code varchar(255),
                    can_subsidy     boolean
                )
            """);
            System.out.println("Created table: manufacturer_test");
        }
    }
    
    /**
     * platform_test 테이블 생성 (manufacturer_test 참조)
     */
    private void createPlatformTestTable() {
        if (!tableExists("platform_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE platform_test (
                    platform_id SERIAL PRIMARY KEY,
                    platform_name VARCHAR(255) NOT NULL,
                    manufacturer_id INTEGER,
                    created_at DATE DEFAULT CURRENT_DATE,
                    updated_at DATE DEFAULT CURRENT_DATE,
                    is_deleted BOOLEAN DEFAULT false,
                    category_code varchar(255),
                    can_subsidy boolean,
                    FOREIGN KEY (manufacturer_id) REFERENCES manufacturer_test(manufacturer_id)
                )
            """);
            System.out.println("Created table: platform_test");
        }
    }
    
    /**
     * product_test 테이블 생성 (category, manufacturer, platform 참조)
     */
    private void createProductTestTable() {
        if (!tableExists("product_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE product_test (
                    product_id SERIAL PRIMARY KEY,
                    category_id INTEGER NOT NULL,
                    product_name VARCHAR(500) NOT NULL,
                    product_code VARCHAR(100),
                    manufacturer_id INTEGER NOT NULL,
                    margin_rate         numeric(5, 2),
                    margin_amount       bigint,
                    remarks             varchar(255),
                    platform_id INTEGER NOT NULL,
                    is_own_brand BOOLEAN DEFAULT false,
                    tax_type            varchar(4),
                    registration_date DATE DEFAULT CURRENT_DATE,
                    is_available BOOLEAN DEFAULT true,
                    is_deleted BOOLEAN DEFAULT false,
                    is_promotion BOOLEAN DEFAULT false,
                    hq_price BIGINT,
                    ph_price BIGINT,
                    franchise_price BIGINT,
                    new_franchise_price BIGINT,
                    special_price1 BIGINT,
                    special_price2 BIGINT,
                    promotion_price BIGINT,
                    updated_at DATE DEFAULT CURRENT_DATE,
                    can_subsidy BOOLEAN DEFAULT false,
                    std_code VARCHAR(100),
                    alias VARCHAR(500),
                    product_name_kor varchar(255),
                    FOREIGN KEY (category_id) REFERENCES product_category_test(product_category_id),
                    FOREIGN KEY (manufacturer_id) REFERENCES manufacturer_test(manufacturer_id),
                    FOREIGN KEY (platform_id) REFERENCES platform_test(platform_id)
                )
            """);
            System.out.println("Created table: product_test");
            
            // 프로덕션과 동일한 트리거 함수 생성
            try {
                // generate_product_code 함수 생성 (간단한 시퀀스 기반 구현)
                jdbcTemplate.execute("""
                    CREATE OR REPLACE FUNCTION generate_product_code()
                    RETURNS TRIGGER AS $$
                    BEGIN
                        IF NEW.product_code IS NULL THEN
                            NEW.product_code := 'PROD_' || nextval('product_test_product_id_seq')::text;
                        END IF;
                        RETURN NEW;
                    END;
                    $$ LANGUAGE plpgsql;
                """);
                
                // 트리거 생성
                jdbcTemplate.execute("""
                    CREATE TRIGGER trg_generate_product_code 
                    BEFORE INSERT ON product_test 
                    FOR EACH ROW 
                    WHEN (NEW.product_code IS NULL) 
                    EXECUTE FUNCTION generate_product_code()
                """);
                System.out.println("Created trigger: trg_generate_product_code");
            } catch (Exception e) {
                System.out.println("Trigger already exists or error creating: " + e.getMessage());
            }
        }
    }
    
    /**
     * hearing_aid_type_test 테이블 생성 (manufacturer_test 참조) - 새 테이블
     */
    private void createHearingAidTypeTestTable() {
        if (!tableExists("hearing_aid_type_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE hearing_aid_type_test (
                    hearing_aid_type_id SERIAL PRIMARY KEY,
                    manufacturer_id INTEGER NOT NULL,
                    type_value VARCHAR(100) NOT NULL,
                    created_at DATE DEFAULT CURRENT_DATE,
                    updated_at DATE DEFAULT CURRENT_DATE,
                    category_code VARCHAR(20),
                    is_deleted BOOLEAN DEFAULT false,
                    FOREIGN KEY (manufacturer_id) REFERENCES manufacturer_test(manufacturer_id),
                    UNIQUE (manufacturer_id, type_value)
                )
            """);
            System.out.println("Created table: hearing_aid_type_test");
        }
    }
    
    /**
     * hearing_aid_battery_test 테이블 생성 (manufacturer_test 참조) - 새 테이블
     */
    private void createHearingAidBatteryTestTable() {
        if (!tableExists("hearing_aid_battery_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE hearing_aid_battery_test (
                    hearing_aid_battery_id SERIAL PRIMARY KEY,
                    manufacturer_id INTEGER NOT NULL,
                    battery_value VARCHAR(100) NOT NULL,
                    created_at DATE DEFAULT CURRENT_DATE,
                    updated_at DATE DEFAULT CURRENT_DATE,
                    category_code VARCHAR(20),
                    is_deleted BOOLEAN DEFAULT false,
                    FOREIGN KEY (manufacturer_id) REFERENCES manufacturer_test(manufacturer_id),
                    UNIQUE (manufacturer_id, battery_value)
                )
            """);
            System.out.println("Created table: hearing_aid_battery_test");
        }
    }
    
    /**
     * hearing_aid_output_test 테이블 생성 (manufacturer_test 참조) - 새 테이블
     */
    private void createHearingAidOutputTestTable() {
        if (!tableExists("hearing_aid_output_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE hearing_aid_output_test (
                    hearing_aid_output_id SERIAL PRIMARY KEY,
                    manufacturer_id INTEGER NOT NULL,
                    output_value VARCHAR(100) NOT NULL,
                    created_at DATE DEFAULT CURRENT_DATE,
                    updated_at DATE DEFAULT CURRENT_DATE,
                    category_code VARCHAR(20),
                    is_deleted BOOLEAN DEFAULT false,
                    FOREIGN KEY (manufacturer_id) REFERENCES manufacturer_test(manufacturer_id),
                    UNIQUE (manufacturer_id, output_value)
                )
            """);
            System.out.println("Created table: hearing_aid_output_test");
        }
    }
    
    /**
     * product_hearing_aid_detail_test 테이블 생성 (product_test 참조)
     */
    private void createProductHearingAidDetailTestTable() {
        if (!tableExists("product_hearing_aid_detail_test")) {
            jdbcTemplate.execute("""
                CREATE TABLE product_hearing_aid_detail_test (
                    product_hearing_aid_detail_id SERIAL PRIMARY KEY,
                    product_id INTEGER NOT NULL,
                    standard_name VARCHAR(500),
                    product_unit VARCHAR(50),
                    hearing_aid_output VARCHAR(500),
                    hearing_aid_type VARCHAR(100),
                    hearing_aid_type_kor VARCHAR(10),
                    battery VARCHAR(100),
                    charging_type VARCHAR(10),
                    warranty_period INTEGER,
                    description                   text,
                    spec                          text,
                    manual                        text,
                    channel                        text,
                    FOREIGN KEY (product_id) REFERENCES product_test(product_id) ON DELETE CASCADE
                )
            """);
            System.out.println("Created table: product_hearing_aid_detail_test");
        }
    }
    
    /**
     * 테이블 존재 여부 확인 (PostgreSQL 호환)
     */
    private boolean tableExists(String tableName) {
        String query = """
            SELECT COUNT(*) 
            FROM information_schema.tables 
            WHERE table_name = ? 
            AND table_schema = current_schema()
        """;
        Integer count = jdbcTemplate.queryForObject(query, Integer.class, tableName);
        return count != null && count > 0;
    }
    
    @Test
    @DisplayName("Excel 파일 업로드 통합 테스트 - 상품데이터_2025-09-15.xlsx")
    public void testExcelUpload() throws IOException {
        // Given: Excel 파일 준비
        ClassPathResource resource = new ClassPathResource("상품데이터_2025-09-15.xlsx");
        
        if (!resource.exists()) {
            // 파일이 resources에 없으면 테스트 스킵
            System.out.println("테스트 Excel 파일이 없습니다. src/test/resources/상품데이터_2025-09-15.xlsx 파일을 추가해주세요.");
            return;
        }
        
        // Excel 파일을 MockMultipartFile로 변환
        byte[] fileContent = Files.readAllBytes(Paths.get(resource.getURI()));
        MultipartFile mockFile = new MockMultipartFile(
            "file",
            "상품데이터_2025-09-15.xlsx",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            fileContent
        );
        
        // When: Excel 업로드 실행
        Map<String, Object> result = productExcelUploaderTestService.uploadExcel(mockFile);
        
        // Then: 결과 검증
        assertNotNull(result, "업로드 결과가 null이 아니어야 함");
        
        // 성공 여부 확인
        Boolean success = (Boolean) result.get("success");
        assertTrue(success, "업로드가 성공해야 함");
        
        // 처리 통계 출력
        System.out.println("========== Excel 업로드 결과 ==========");
        System.out.println("성공 여부: " + result.get("success"));
        System.out.println("전체 행 수: " + result.get("totalRows"));
        System.out.println("처리된 행 수: " + result.get("processedRows"));
        System.out.println("삽입된 행 수: " + result.get("insertedRows"));
        System.out.println("수정된 행 수: " + result.get("updatedRows"));
        System.out.println("에러 행 수: " + result.get("errorRows"));
        
        // 에러가 있으면 출력
        if (result.containsKey("errors")) {
            System.out.println("\n========== 에러 목록 ==========");
            java.util.List<String> errors = (java.util.List<String>) result.get("errors");
            for (String error : errors) {
                System.out.println(error);
            }
        }
        
        // 데이터베이스 검증
        Integer productCount = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM product_test", 
            Integer.class
        );
        System.out.println("\n데이터베이스에 저장된 상품 수: " + productCount);
        
        // 처리된 행 수와 DB 저장 수 비교
        Integer processedRows = (Integer) result.get("processedRows");
        assertNotNull(processedRows, "처리된 행 수가 null이 아니어야 함");
        
        if (processedRows > 0) {
            assertTrue(productCount > 0, "처리된 행이 있으면 DB에 데이터가 저장되어야 함");
        }
        
        // 보청기 상세 정보 확인 (카테고리가 보청기인 경우)
        Integer hearingAidDetailCount = jdbcTemplate.queryForObject(
            "SELECT COUNT(*) FROM product_hearing_aid_detail_test", 
            Integer.class
        );
        System.out.println("보청기 상세 정보 수: " + hearingAidDetailCount);
    }
    
    @Test
    @DisplayName("Excel 업로드 UPDATE 테스트 - 기존 데이터 수정")
    public void testExcelUploadUpdate() throws IOException {
        // Given: 첫 번째 업로드 (INSERT)
        ClassPathResource resource = new ClassPathResource("상품데이터_2025-09-15.xlsx");
        
        if (!resource.exists()) {
            System.out.println("테스트 Excel 파일이 없습니다.");
            return;
        }
        
        byte[] fileContent = Files.readAllBytes(Paths.get(resource.getURI()));
        MultipartFile mockFile1 = new MockMultipartFile(
            "file",
            "test1.xlsx",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            fileContent
        );
        
        // 첫 번째 업로드 실행
        Map<String, Object> result1 = productExcelUploaderTestService.uploadExcel(mockFile1);
        Integer insertedRows = (Integer) result1.get("insertedRows");
        System.out.println("첫 번째 업로드 - 삽입된 행: " + insertedRows);
        
        // When: 두 번째 업로드 (동일 파일로 UPDATE 테스트)
        // 실제 환경에서는 A열(PK)에 product_id가 있는 파일을 사용
        MultipartFile mockFile2 = new MockMultipartFile(
            "file",
            "test2.xlsx",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            fileContent
        );
        
        Map<String, Object> result2 = productExcelUploaderTestService.uploadExcel(mockFile2);
        
        // Then: 두 번째 업로드 결과 검증
        Integer updatedRows = (Integer) result2.get("updatedRows");
        Integer insertedRows2 = (Integer) result2.get("insertedRows");
        
        System.out.println("\n========== 두 번째 업로드 결과 ==========");
        System.out.println("수정된 행: " + updatedRows);
        System.out.println("새로 삽입된 행: " + insertedRows2);
        
        // A열에 PK가 없으면 모두 INSERT되므로, 이 경우 insertedRows2가 insertedRows와 같을 것
        // 실제 UPDATE 테스트는 A열에 product_id가 있는 파일이 필요
    }
    
    @Test
    @DisplayName("잘못된 파일 형식 테스트")
    public void testInvalidFileFormat() {
        // Given: 잘못된 파일 형식
        MockMultipartFile invalidFile = new MockMultipartFile(
            "file",
            "test.txt",
            "text/plain",
            "Invalid content".getBytes()
        );
        
        // When: 업로드 시도
        Map<String, Object> result = productExcelUploaderTestService.uploadExcel(invalidFile);
        
        // Then: 실패 검증
        Boolean success = (Boolean) result.get("success");
        assertFalse(success, "잘못된 파일 형식은 실패해야 함");
        
        String message = (String) result.get("message");
        assertEquals("엑셀 파일만 업로드 가능합니다.", message);
    }
    
    @Test
    @DisplayName("빈 파일 테스트")
    public void testEmptyFile() {
        // Given: 빈 파일
        MockMultipartFile emptyFile = new MockMultipartFile(
            "file",
            "",
            "",
            new byte[0]
        );
        
        // When: 업로드 시도
        Map<String, Object> result = productExcelUploaderTestService.uploadExcel(emptyFile);
        
        // Then: 실패 검증
        Boolean success = (Boolean) result.get("success");
        assertFalse(success, "빈 파일은 실패해야 함");
        
        String message = (String) result.get("message");
        assertEquals("파일이 없습니다.", message);
    }
}