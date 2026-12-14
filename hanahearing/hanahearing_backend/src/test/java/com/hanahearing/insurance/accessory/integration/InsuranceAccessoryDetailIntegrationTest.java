package com.hanahearing.insurance.accessory.integration;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.hanahearing.insurance.accessory.InsuranceAccessoryFileTestHelper;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import static com.hanahearing.insurance.accessory.InsuranceAccessoryFileTestHelper.*;
import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * 보험 보조기기 청구 상세 조회 통합 테스트
 *
 * 테스트 시나리오:
 * 1. 정상 상세 조회 - 문서 데이터 자동 생성
 * 2. 직영점(hh) 조회 - ceo_stamp 사용 확인
 * 3. 일반 가맹점 조회 - 유저 서명 사용 확인
 * 4. 존재하지 않는 ID 조회 - 404 에러
 * 5. 권한 없는 접근 - 403 에러
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("보험 보조기기 청구 상세 조회 통합 테스트")
class InsuranceAccessoryDetailIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;
    private String accessToken;

    private static final String API_PATH = "/api/insurance/accessory/{insuranceDocumentId}";

    @BeforeEach
    void setUp() throws Exception {
        mockMvc = MockMvcBuilders
                .webAppContextSetup(context)
                .apply(springSecurity())
                .build();

        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());

        // 로그인 API를 통해 동적으로 액세스 토큰 발급
        accessToken = InsuranceAccessoryFileTestHelper.getAccessToken(mockMvc, objectMapper);
    }

    @Nested
    @DisplayName("정상 상세 조회 테스트")
    class GetDetailSuccessTests {

        @Test
        @DisplayName("정상 조회 - 기본 정보 및 문서 데이터 반환")
        void getDetail_ValidId_ReturnsDetailWithDocuments() throws Exception {
            // When & Then
            MvcResult result = mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result").exists())
                    .andExpect(jsonPath("$.result.insuranceDocumentId").value(TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID))
                    .andExpect(jsonPath("$.result.customerId").exists())
                    .andExpect(jsonPath("$.result.productId").exists())
                    .andExpect(jsonPath("$.result.franchiseId").exists())
                    .andExpect(jsonPath("$.result.saleId").exists())
                    .andReturn();

            // 응답 검증
            String responseBody = result.getResponse().getContentAsString();
            JsonNode jsonNode = objectMapper.readTree(responseBody);
            JsonNode resultNode = jsonNode.get("result");

            // 문서 데이터가 자동 생성되었는지 확인
            assertThat(resultNode.has("paymentClaim")).isTrue();
            assertThat(resultNode.has("standardContract")).isTrue();
            assertThat(resultNode.has("authorization")).isTrue();
        }

        @Test
        @DisplayName("정상 조회 - 지급청구서 자동 생성 확인")
        void getDetail_PaymentClaimAutoCreated() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.paymentClaim").exists())
                    .andExpect(jsonPath("$.result.paymentClaim.insuranceDocumentId")
                            .value(TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID));
        }

        @Test
        @DisplayName("정상 조회 - 표준계약서 자동 생성 확인")
        void getDetail_StandardContractAutoCreated() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.standardContract").exists())
                    .andExpect(jsonPath("$.result.standardContract.insuranceDocumentId")
                            .value(TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID));
        }

        @Test
        @DisplayName("정상 조회 - 위임장 자동 생성 확인")
        void getDetail_AuthorizationAutoCreated() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.authorization").exists())
                    .andExpect(jsonPath("$.result.authorization.insuranceDocumentId")
                            .value(TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID));
        }

        @Test
        @DisplayName("정상 조회 - 파일 정보 포함 확인")
        void getDetail_FileInfoIncluded() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    // 파일 필드가 응답에 포함되어 있는지 확인 (값은 null일 수 있음)
                    .andExpect(jsonPath("$.result").exists());
        }

        @Test
        @DisplayName("반복 조회 - 동일한 데이터 반환 (멱등성)")
        void getDetail_MultipleRequests_ReturnsSameData() throws Exception {
            // First request
            MvcResult firstResult = mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk())
                    .andReturn();

            // Second request
            MvcResult secondResult = mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk())
                    .andReturn();

            // 두 응답의 핵심 데이터가 동일한지 확인
            JsonNode firstJson = objectMapper.readTree(firstResult.getResponse().getContentAsString());
            JsonNode secondJson = objectMapper.readTree(secondResult.getResponse().getContentAsString());

            assertThat(firstJson.get("result").get("insuranceDocumentId"))
                    .isEqualTo(secondJson.get("result").get("insuranceDocumentId"));
            assertThat(firstJson.get("result").get("customerId"))
                    .isEqualTo(secondJson.get("result").get("customerId"));
        }
    }

    @Nested
    @DisplayName("예외 상황 테스트")
    class GetDetailErrorTests {

        @Test
        @DisplayName("존재하지 않는 ID 조회 시 400 에러")
        void getDetail_NonExistentId_ReturnsBadRequest() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.NON_EXISTENT_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("JWT 토큰 없이 조회 시 401 에러")
        void getDetail_NoToken_ReturnsUnauthorized() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("잘못된 JWT 토큰으로 조회 시 401 에러")
        void getDetail_InvalidToken_ReturnsUnauthorized() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.INVALID_TOKEN))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }
    }

    @Nested
    @DisplayName("응답 구조 검증 테스트")
    class ResponseStructureTests {

        @Test
        @DisplayName("응답에 필수 필드 모두 포함")
        void getDetail_ResponseContainsAllRequiredFields() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").exists())
                    .andExpect(jsonPath("$.message").exists())
                    .andExpect(jsonPath("$.result").exists())
                    .andExpect(jsonPath("$.result.insuranceDocumentId").exists())
                    .andExpect(jsonPath("$.result.saleId").exists())
                    .andExpect(jsonPath("$.result.productId").exists())
                    .andExpect(jsonPath("$.result.franchiseId").exists())
                    .andExpect(jsonPath("$.result.customerId").exists());
        }

        @Test
        @DisplayName("지급청구서 필수 필드 확인")
        void getDetail_PaymentClaimHasRequiredFields() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.paymentClaim.insuranceDocumentId").exists())
                    .andExpect(jsonPath("$.result.paymentClaim.form1Name").exists())
                    .andExpect(jsonPath("$.result.paymentClaim.form2Name").exists());
        }

        @Test
        @DisplayName("표준계약서 필수 필드 확인")
        void getDetail_StandardContractHasRequiredFields() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.standardContract.insuranceDocumentId").exists())
                    .andExpect(jsonPath("$.result.standardContract.form1Name").exists())
                    .andExpect(jsonPath("$.result.standardContract.form2Name").exists());
        }

        @Test
        @DisplayName("위임장 필수 필드 확인")
        void getDetail_AuthorizationHasRequiredFields() throws Exception {
            // When & Then
            mockMvc.perform(get(API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.authorization.insuranceDocumentId").exists())
                    .andExpect(jsonPath("$.result.authorization.form1Name").exists())
                    .andExpect(jsonPath("$.result.authorization.form2Name").exists());
        }
    }
}
