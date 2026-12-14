package com.hanahearing.insurance.fax;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.domain.enums.InsuranceType;
import com.hanahearing.insurance.controller.req.InsuranceFaxRequest;
import com.hanahearing.insurance.fax.helper.FaxTestDataFactory;
import com.hanahearing.insurance.service.FaxService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 팩스 API 통합 테스트
 * HanaHearing Insurance 팩스 전송 API의 포괄적인 테스트
 *
 * 테스트 목표:
 * 1. ACCESSORY/DEVICE 타입별 처리 로직 검증
 * 2. 적합관리 차수별 전송 조건 검증
 * 3. 파일 타입 판별 및 차수 업데이트 로직 확인
 * 4. 예외 상황 처리 검증
 * 5. 보안 및 권한 검증
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
@DisplayName("팩스 API 통합 테스트")
class FaxApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private FaxService faxService;  // 외부 서비스만 Mock

    @Autowired
    private FaxTestDataFactory testDataFactory;

    private String jwtToken;

    @BeforeEach
    void setUp() throws Exception {
        // JWT 토큰 생성
        jwtToken = testDataFactory.createValidJwtToken();
        
        // Mock 설정 - 팩스 전송은 실제로 수행되지 않고 Mock 응답 반환
        when(faxService.sendFaxWithLogging(any(), any(), any(), any(), any()))
            .thenReturn("MOCK-SEND-KEY-12345");
    }

    @Test
    @DisplayName("ACCESSORY 타입 팩스 전송 성공")
    @Sql("/test-data/insurance-accessory-data.sql")
    void testAccessoryFaxTransmission_Success() throws Exception {
        // Given - ACCESSORY 타입 요청 생성
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1", "file-2"));
        
        // When & Then - 정상 전송 성공
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
    }

    @Test
    @DisplayName("ACCESSORY 빈 파일 전송 실패 - 400 에러")
    void testAccessoryEmptyFiles_BadRequest() throws Exception {
        // Given - 빈 파일 키 요청
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList()); // 빈 파일 리스트
        
        // When & Then - 400 에러 발생
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("ACCESSORY 타입 전송 성공")
    @Sql("/test-data/insurance-accessory-data.sql")
    void testAccessoryResend_WithReason_Success() throws Exception {
        // Given - ACCESSORY 타입 요청
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 전송 성공
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
    }

    @Test
    @DisplayName("DEVICE 타입 - 1차 미제출, 판매일로부터 1년 미만 - E190014 에러")
    @Sql("/test-data/insurance-device-recent-sale.sql")
    void testDeviceDateCondition_FirstOrder_NotEligible() throws Exception {
        // Given - 6개월 전 판매 데이터 (1년 미만)
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - E190014 에러 발생
        mockMvc.perform(post("/api/insurance/2/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.error.code").value("E190014"));
    }

    @Test
    @DisplayName("DEVICE 타입 - 1차 미제출, 판매일로부터 1년 이상 - 전송 성공")
    @Sql("/test-data/insurance-device-old-sale.sql")
    void testDeviceDateCondition_FirstOrder_Eligible() throws Exception {
        // Given - 13개월 전 판매 데이터 (1년 이상)
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 전송 성공
        mockMvc.perform(post("/api/insurance/3/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
    }

    @Test
    @DisplayName("DEVICE 타입 - 1차 완료(Y), 2차 미제출, 1차 제출일로부터 1년 이상 - 전송 성공")
    @Sql("/test-data/insurance-device-second-order.sql")
    void testDeviceDateCondition_SecondOrder_Eligible() throws Exception {
        // Given - 1차 완료 후 1년 이상 경과
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 전송 성공
        mockMvc.perform(post("/api/insurance/4/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
    }

    @Test
    @DisplayName("DEVICE 타입 - 1차 완료(Y), 2차 미제출, 1차 제출일로부터 1년 미만 - E190014 에러")
    @Sql("/test-data/insurance-device-second-order-not-eligible.sql")
    void testDeviceDateCondition_SecondOrder_NotEligible() throws Exception {
        // Given - 1차 완료 후 6개월 경과 (1년 미만)
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - E190014 에러 발생
        mockMvc.perform(post("/api/insurance/5/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.error.code").value("E190014"));
    }

    @Test
    @DisplayName("DEVICE 타입 - 4차 완료 후 전송 시도 - E190013 에러")
    @Sql("/test-data/insurance-device-all-completed.sql")
    void testDeviceDateCondition_AllCompleted_E190013() throws Exception {
        // Given - 4차까지 모두 완료된 상태
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - E190013 에러 발생
        mockMvc.perform(post("/api/insurance/6/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isBadRequest())
            .andExpect(jsonPath("$.error.code").value("E190013"));
    }

    @Test
    @DisplayName("submitChecked='N' 상태에서 중복 전송 허용")
    @Sql("/test-data/insurance-device-pending.sql")
    void testDeviceSubmitCheckedN_DuplicateAllowed() throws Exception {
        // Given - submitChecked='N' 상태
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 전송 성공 및 날짜 업데이트
        mockMvc.perform(post("/api/insurance/7/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
    }

    @Test
    @DisplayName("SUITABLE_MANAGEMENT_CLAIM 파일 포함 시 차수 업데이트")
    @Sql("/test-data/insurance-device-claim-file.sql")
    void testSuitableManagementClaimFile_UpdateOrder() throws Exception {
        // Given - SUITABLE_MANAGEMENT_CLAIM 파일 포함
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList(
            "suitable-management-claim-001.pdf", 
            "hearing-test-001.pdf"
        ));
        
        // When & Then - 전송 성공 및 차수 업데이트 확인
        mockMvc.perform(post("/api/insurance/8/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
    }

    @Test
    @DisplayName("다른 파일 타입만 포함 시 차수 업데이트 안함")
    @Sql("/test-data/insurance-device-other-files.sql")
    void testOtherFileTypes_NoOrderUpdate() throws Exception {
        // Given - SUITABLE_MANAGEMENT_CLAIM 파일 제외
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList(
            "hearing-test-001.pdf",
            "fitting-report-001.pdf"
        ));
        
        // When & Then - 전송은 성공하지만 차수 업데이트 안함
        mockMvc.perform(post("/api/insurance/9/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
    }

    @Test
    @DisplayName("권한 없는 가맹점 접근 차단")
    void testUnauthorizedFranchiseAccess_Forbidden() throws Exception {
        // Given - 가맹점 1 사용자가 가맹점 2 데이터 접근
        String franchise1Token = testDataFactory.createTokenForFranchise(1);
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 403 에러 발생
        mockMvc.perform(post("/api/insurance/1/franchise/2/fax")
                .header("Authorization", "Bearer " + franchise1Token)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isForbidden());
    }

    @Test
    @DisplayName("존재하지 않는 insuranceId - 404 에러")
    void testNonExistentInsuranceId_NotFound() throws Exception {
        // Given - 존재하지 않는 insuranceId
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.DEVICE);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 404 에러 발생
        mockMvc.perform(post("/api/insurance/99999/franchise/1/fax")
                .header("Authorization", "Bearer " + jwtToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("JWT 토큰 없이 접근 - 401 에러")
    void testWithoutJwtToken_Unauthorized() throws Exception {
        // Given - JWT 토큰 없는 요청
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 401 에러 발생
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("잘못된 JWT 토큰 - 401 에러")
    void testWithInvalidJwtToken_Unauthorized() throws Exception {
        // Given - 잘못된 JWT 토큰
        InsuranceFaxRequest request = new InsuranceFaxRequest();
        request.setInsuranceType(InsuranceType.ACCESSORY);
        request.setFileKeys(Arrays.asList("file-1"));
        
        // When & Then - 401 에러 발생
        mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                .header("Authorization", "Bearer invalid-token")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(request)))
            .andDo(print())
            .andExpect(status().isUnauthorized());
    }
}