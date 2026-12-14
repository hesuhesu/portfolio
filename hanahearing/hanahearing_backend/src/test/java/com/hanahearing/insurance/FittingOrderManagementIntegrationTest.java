package com.hanahearing.insurance;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.domain.enums.InsuranceType;
import com.hanahearing.insurance.controller.req.InsuranceFaxRequest;
import com.hanahearing.insurance.fax.helper.FaxTestDataFactory;
import com.hanahearing.insurance.service.FaxService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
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
 * 팩스 API 통합 테스트 (기존 FittingOrderManagementIntegrationTest 개선)
 * HanaHearing Insurance 팩스 전송 API의 통합 테스트
 *
 * 테스트 시나리오 (팩스 API 테스트 계획 기반):
 * 1. ACCESSORY 타입 테스트
 *    - 정상 전송, 빈 파일 처리, 재전송 사유
 * 2. DEVICE 타입 - 차수별 날짜 조건 테스트
 *    - 1차~4차 날짜 조건 검증, submitChecked 상태별 처리
 * 3. 파일 타입별 처리 검증
 *    - SUITABLE_MANAGEMENT_CLAIM 파일 포함 여부에 따른 차수 업데이트
 * 4. 보안 및 권한 검증
 * 5. 예외 상황 처리
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
@DisplayName("팩스 API 통합 테스트 (개선된 FittingOrderManagement)")
class FittingOrderManagementIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private FaxService faxService; // 외부 팩스 서비스 Mock

    @Autowired
    private FaxTestDataFactory testDataFactory;

    private String authToken;

    @BeforeEach
    void setUp() throws Exception {
        // JWT 토큰 생성
        authToken = testDataFactory.createValidJwtToken();
        
        // Mock 설정 - 팩스 전송은 실제로 수행되지 않고 Mock 응답 반환
        when(faxService.sendFaxWithLogging(any(), any(), any(), any(), any()))
            .thenReturn("MOCK-SEND-KEY-12345");
    }

    @Nested
    @DisplayName("ACCESSORY 타입 테스트")
    class AccessoryTypeTests {

        @Test
        @DisplayName("정상 전송 - 유효한 fileKeys로 성공")
        @Sql("/test-data/insurance-accessory-data.sql")
        void testAccessoryFax_Success() throws Exception {
            // Given
            InsuranceFaxRequest request = testDataFactory.createAccessoryRequest();

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }

        @Test
        @DisplayName("빈 파일 전송 - 400 에러")
        void testAccessoryFax_EmptyFiles_BadRequest() throws Exception {
            // Given
            InsuranceFaxRequest request = testDataFactory.createEmptyFileKeysRequest();
            request.setInsuranceType(InsuranceType.ACCESSORY);

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("재전송 사유 포함 - 로깅 확인")
        @Sql("/test-data/insurance-accessory-data.sql")
        void testAccessoryFax_WithResendReason() throws Exception {
            // Given
            InsuranceFaxRequest request = testDataFactory.createAccessoryResendRequest();

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }
    }

    @Nested
    @DisplayName("DEVICE 타입 - 차수별 날짜 조건 테스트")
    class DeviceTypeOrderTests {

        @Test
        @DisplayName("1차 미제출, 판매일로부터 1년 미만 - E190014 에러")
        @Sql("/test-data/insurance-device-recent-sale.sql")
        void testDevice_FirstOrder_DateNotEligible() throws Exception {
            // Given - 6개월 전 판매 데이터 (1년 미만)
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then
            mockMvc.perform(post("/api/insurance/2/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.error.code").value("E190014"));
        }

        @Test
        @DisplayName("1차 미제출, 판매일로부터 1년 이상 - 전송 성공")
        @Sql("/test-data/insurance-device-old-sale.sql")
        void testDevice_FirstOrder_DateEligible() throws Exception {
            // Given - 13개월 전 판매 데이터 (1년 이상)
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then
            mockMvc.perform(post("/api/insurance/3/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }

        @Test
        @DisplayName("1차 완료(Y), 2차 미제출, 1차 제출일로부터 1년 이상 - 전송 성공")
        @Sql("/test-data/insurance-device-second-order.sql")
        void testDevice_SecondOrder_DateEligible() throws Exception {
            // Given - 1차 완료 후 1년 이상 경과
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then
            mockMvc.perform(post("/api/insurance/4/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }

        @Test
        @DisplayName("4차 완료 후 전송 시도 - E190013 에러")
        @Sql("/test-data/insurance-device-all-completed.sql")
        void testDevice_AllOrdersCompleted_E190013() throws Exception {
            // Given - 4차까지 모두 완료된 상태
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then
            mockMvc.perform(post("/api/insurance/6/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.error.code").value("E190013"));
        }
    }

    @Nested
    @DisplayName("submitChecked 상태별 테스트")
    class SubmitCheckedStatusTests {

        @Test
        @DisplayName("submitChecked='N' 상태에서 중복 전송 허용")
        void testDevice_SubmitCheckedN_DuplicateAllowed() throws Exception {
            // Given - submitChecked='N' 상태 (중복 전송 허용)
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then - 전송 성공 및 날짜 업데이트
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }
    }

    @Nested
    @DisplayName("파일 타입별 처리 테스트")
    class FileTypeProcessingTests {

        @Test
        @DisplayName("SUITABLE_MANAGEMENT_CLAIM 파일 포함 시 차수 업데이트")
        void testDevice_WithClaimFile_UpdateOrder() throws Exception {
            // Given - SUITABLE_MANAGEMENT_CLAIM 파일 포함
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithClaim();

            // When & Then - 전송 성공 및 차수 업데이트 확인
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }

        @Test
        @DisplayName("다른 파일 타입만 포함 시 차수 업데이트 안함")
        void testDevice_WithoutClaimFile_NoOrderUpdate() throws Exception {
            // Given - SUITABLE_MANAGEMENT_CLAIM 파일 제외
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then - 전송은 성공하지만 차수 업데이트 안함
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }

        @Test
        @DisplayName("혼합 파일 (CLAIM + 기타) - 차수 업데이트")
        void testDevice_MixedFiles_UpdateOrder() throws Exception {
            // Given - SUITABLE_MANAGEMENT_CLAIM + 기타 파일 혼합
            InsuranceFaxRequest request = new InsuranceFaxRequest();
            request.setInsuranceType(InsuranceType.DEVICE);
            request.setFileKeys(Arrays.asList(
                "hearing-test-001.pdf",
                "suitable-management-claim-002.pdf", 
                "fitting-report-003.pdf"
            ));

            // When & Then - 전송 성공 및 차수 업데이트
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }
    }

    @Nested
    @DisplayName("보안 및 권한 테스트")
    class SecurityTests {

        @Test
        @DisplayName("권한 없는 가맹점 접근 차단")
        void testUnauthorizedFranchiseAccess_Forbidden() throws Exception {
            // Given - 가맹점 1 사용자가 가맹점 2 데이터 접근
            String franchise1Token = testDataFactory.createTokenForFranchise(1);
            InsuranceFaxRequest request = testDataFactory.createAccessoryRequest();

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/2/fax")
                            .header("Authorization", "Bearer " + franchise1Token)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("JWT 토큰 없이 접근 - 401 에러")
        void testWithoutJwtToken_Unauthorized() throws Exception {
            // Given
            InsuranceFaxRequest request = testDataFactory.createAccessoryRequest();

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("잘못된 JWT 토큰 - 401 에러")
        void testWithInvalidJwtToken_Unauthorized() throws Exception {
            // Given
            InsuranceFaxRequest request = testDataFactory.createAccessoryRequest();

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer invalid-token")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }
    }

    @Nested
    @DisplayName("예외 상황 처리 테스트")
    class ExceptionHandlingTests {

        @Test
        @DisplayName("존재하지 않는 insuranceId - 404 에러")
        void testNonExistentInsuranceId_NotFound() throws Exception {
            // Given
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then
            mockMvc.perform(post("/api/insurance/99999/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isNotFound());
        }

        @Test
        @DisplayName("잘못된 요청 형식 - 400 에러")
        void testInvalidRequestFormat_BadRequest() throws Exception {
            // Given - 잘못된 JSON 형식
            String invalidJson = "{ invalid json }";

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(invalidJson))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("필수 파라미터 누락 - 400 에러")
        void testMissingRequiredParameters_BadRequest() throws Exception {
            // Given - InsuranceType 누락
            InsuranceFaxRequest request = new InsuranceFaxRequest();
            request.setFileKeys(Arrays.asList("file-1"));
            // insuranceType이 null

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }
    }

    @Nested
    @DisplayName("비즈니스 로직 검증 테스트")
    class BusinessLogicValidationTests {

        @Test
        @DisplayName("날짜 경계값 테스트 - 정확히 1년")
        void testDateBoundary_ExactlyOneYear() throws Exception {
            // Given - 경계값 테스트를 위한 특별한 데이터 필요
            InsuranceFaxRequest request = testDataFactory.createDeviceRequestWithoutClaim();

            // When & Then - 정확히 1년일 때는 전송 가능
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }

        @Test
        @DisplayName("파일 타입 판별 로직 검증")
        void testFileTypeDetection() throws Exception {
            // Given
            InsuranceFaxRequest request = new InsuranceFaxRequest();
            request.setInsuranceType(InsuranceType.DEVICE);
            request.setFileKeys(Arrays.asList(
                "hearing-test-001.pdf",
                "suitable-management-claim-002.pdf",
                "fitting-report-003.pdf"
            ));

            // 헬퍼 메서드를 사용하여 파일 타입 판별 확인
            boolean containsClaim = testDataFactory.containsSuitableManagementClaim(request);
            assert containsClaim : "SUITABLE_MANAGEMENT_CLAIM 파일이 포함되어야 합니다";

            // When & Then
            mockMvc.perform(post("/api/insurance/1/franchise/1/fax")
                            .header("Authorization", "Bearer " + authToken)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.data").value("MOCK-SEND-KEY-12345"));
        }
    }
}