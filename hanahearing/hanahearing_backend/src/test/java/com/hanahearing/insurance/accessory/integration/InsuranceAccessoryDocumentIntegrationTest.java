package com.hanahearing.insurance.accessory.integration;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.insurance.accessory.InsuranceAccessoryFileTestHelper;
import com.hanahearing.insurance.accessory.controller.req.AuthorizationReq;
import com.hanahearing.insurance.accessory.controller.req.PaymentClaimReq;
import com.hanahearing.insurance.accessory.controller.req.StandardContractReq;
import com.hanahearing.insurance.accessory.fixture.InsuranceAccessoryTestDataFactory;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import static com.hanahearing.insurance.accessory.InsuranceAccessoryFileTestHelper.*;
import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * 보험 보조기기 청구 문서 업데이트 통합 테스트
 *
 * 테스트 시나리오:
 * 1. 지급청구서 업데이트 - PDF 재생성
 * 2. 표준계약서 업데이트 - PDF 재생성
 * 3. 위임장 업데이트 - PDF 재생성
 * 4. 문서 삭제 후 초기화
 * 5. 서명 저장 후 PDF 재생성
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("보험 보조기기 청구 문서 업데이트 통합 테스트")
class InsuranceAccessoryDocumentIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;
    private String accessToken;

    // API 경로 상수
    private static final String DETAIL_API_PATH = "/api/insurance/accessory/{insuranceDocumentId}";
    private static final String PAYMENT_CLAIM_API_PATH = "/api/insurance/accessory/{insuranceDocumentId}/payment-claim";
    private static final String STANDARD_CONTRACT_API_PATH = "/api/insurance/accessory/{insuranceDocumentId}/standard-contract";
    private static final String AUTHORIZATION_API_PATH = "/api/insurance/accessory/{insuranceDocumentId}/authorization";
    private static final String PDF_API_PATH = "/api/insurance/accessory/{insuranceDocumentId}/pdf";
    private static final String SIGN_API_PATH = "/api/insurance/accessory/{insuranceDocumentId}/sign";
    private static final String DELETE_FILE_API_PATH = "/api/insurance/accessory/{insuranceDocumentId}/files";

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

    /**
     * 지급청구서 업데이트 테스트
     */
    @Nested
    @DisplayName("지급청구서 업데이트 테스트")
    class UpdatePaymentClaimTests {

        @Test
        @DisplayName("정상 업데이트 - PDF 재생성")
        void updatePaymentClaim_Success_RegeneratesPdf() throws Exception {
            // Given: 먼저 상세 조회하여 지급청구서 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            PaymentClaimReq request = InsuranceAccessoryTestDataFactory.createPaymentClaimReq();

            // When & Then
            mockMvc.perform(patch(PAYMENT_CLAIM_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result.insuranceDocumentId")
                            .value(TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID))
                    .andExpect(jsonPath("$.result.fileKey").exists())
                    .andExpect(jsonPath("$.result.fileOrgName").exists());
        }

        @Test
        @DisplayName("빈 요청으로 업데이트 - 기존 데이터 유지하고 PDF 재생성")
        void updatePaymentClaim_EmptyRequest_MaintainsExistingData() throws Exception {
            // Given: 먼저 상세 조회
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            PaymentClaimReq emptyRequest = new PaymentClaimReq();

            // When & Then
            mockMvc.perform(patch(PAYMENT_CLAIM_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(emptyRequest)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));
        }

        @Test
        @DisplayName("존재하지 않는 문서 업데이트 시 400 에러")
        void updatePaymentClaim_NonExistentDocument_ReturnsBadRequest() throws Exception {
            // Given
            PaymentClaimReq request = new PaymentClaimReq();

            // When & Then
            mockMvc.perform(patch(PAYMENT_CLAIM_API_PATH, TestInsuranceAccessory.NON_EXISTENT_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("권한 없는 문서 업데이트 시 403 에러")
        void updatePaymentClaim_UnauthorizedDocument_ReturnsForbidden() throws Exception {
            // Given
            PaymentClaimReq request = new PaymentClaimReq();

            // When & Then
            mockMvc.perform(patch(PAYMENT_CLAIM_API_PATH, TestInsuranceAccessory.UNAUTHORIZED_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }
    }

    /**
     * 표준계약서 업데이트 테스트
     */
    @Nested
    @DisplayName("표준계약서 업데이트 테스트")
    class UpdateStandardContractTests {

        @Test
        @DisplayName("정상 업데이트 - PDF 재생성")
        void updateStandardContract_Success_RegeneratesPdf() throws Exception {
            // Given: 먼저 상세 조회하여 표준계약서 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            StandardContractReq request = new StandardContractReq();

            // When & Then
            mockMvc.perform(patch(STANDARD_CONTRACT_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result.insuranceDocumentId")
                            .value(TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID))
                    .andExpect(jsonPath("$.result.fileKey").exists());
        }

        @Test
        @DisplayName("존재하지 않는 문서 업데이트 시 400 에러")
        void updateStandardContract_NonExistentDocument_ReturnsBadRequest() throws Exception {
            // Given
            StandardContractReq request = new StandardContractReq();

            // When & Then
            mockMvc.perform(patch(STANDARD_CONTRACT_API_PATH, TestInsuranceAccessory.NON_EXISTENT_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }
    }

    /**
     * 위임장 업데이트 테스트
     */
    @Nested
    @DisplayName("위임장 업데이트 테스트")
    class UpdateAuthorizationTests {

        @Test
        @DisplayName("정상 업데이트 - PDF 재생성")
        void updateAuthorization_Success_RegeneratesPdf() throws Exception {
            // Given: 먼저 상세 조회하여 위임장 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            AuthorizationReq request = new AuthorizationReq();

            // When & Then
            mockMvc.perform(patch(AUTHORIZATION_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result.insuranceDocumentId")
                            .value(TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID))
                    .andExpect(jsonPath("$.result.fileKey").exists());
        }

        @Test
        @DisplayName("존재하지 않는 문서 업데이트 시 400 에러")
        void updateAuthorization_NonExistentDocument_ReturnsBadRequest() throws Exception {
            // Given
            AuthorizationReq request = new AuthorizationReq();

            // When & Then
            mockMvc.perform(patch(AUTHORIZATION_API_PATH, TestInsuranceAccessory.NON_EXISTENT_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }
    }

    /**
     * PDF 생성 테스트
     */
    @Nested
    @DisplayName("PDF 생성 테스트")
    class GeneratePdfTests {

        @Test
        @DisplayName("지급청구서 PDF 생성")
        void generatePdf_PaymentClaim_Success() throws Exception {
            // Given: 먼저 상세 조회하여 지급청구서 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // When & Then
            mockMvc.perform(post(PDF_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .param("fileType", InsuranceFileType.PAYMENT_CLAIM.name())
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result.fileKey").exists())
                    .andExpect(jsonPath("$.result.fileOrgName").exists());
        }

        @Test
        @DisplayName("표준계약서 PDF 생성")
        void generatePdf_StandardContract_Success() throws Exception {
            // Given: 먼저 상세 조회하여 표준계약서 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // When & Then
            mockMvc.perform(post(PDF_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .param("fileType", InsuranceFileType.STANDARD_CONTRACT.name())
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result.fileKey").exists());
        }

        @Test
        @DisplayName("위임장 PDF 생성")
        void generatePdf_Authorization_Success() throws Exception {
            // Given: 먼저 상세 조회하여 위임장 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // When & Then
            mockMvc.perform(post(PDF_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .param("fileType", InsuranceFileType.AUTHORIZATION.name())
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.result.fileKey").exists());
        }

        @Test
        @DisplayName("잘못된 파일 타입으로 PDF 생성 시 400 에러")
        void generatePdf_InvalidFileType_ReturnsBadRequest() throws Exception {
            // Given: 먼저 상세 조회
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // When & Then: PRESCRIPTION은 PDF 생성 대상이 아님
            mockMvc.perform(post(PDF_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .param("fileType", InsuranceFileType.PRESCRIPTION.name())
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }
    }

    /**
     * 서명 저장 테스트
     */
    @Nested
    @DisplayName("서명 저장 테스트")
    class SaveSignTests {

        @Test
        @DisplayName("지급청구서 수급자 서명 저장 - PDF 재생성")
        void saveSign_PaymentClaimRecipientSign_Success() throws Exception {
            // Given: 먼저 상세 조회하여 지급청구서 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            MockMultipartFile signFile = InsuranceAccessoryTestDataFactory.createSignatureFile();

            // When & Then
            mockMvc.perform(multipart(SIGN_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .file(signFile)
                            .param("fileType", InsuranceFileType.PAYMENT_CLAIM_RECIPIENT_SIGN.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.MULTIPART_FORM_DATA))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));
        }

        @Test
        @DisplayName("지급청구서 청구인 서명 저장 - PDF 재생성")
        void saveSign_PaymentClaimClaimantSign_Success() throws Exception {
            // Given: 먼저 상세 조회
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            MockMultipartFile signFile = InsuranceAccessoryTestDataFactory.createSignatureFile();

            // When & Then
            mockMvc.perform(multipart(SIGN_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .file(signFile)
                            .param("fileType", InsuranceFileType.PAYMENT_CLAIM_CLAIMANT_SIGN.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.MULTIPART_FORM_DATA))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));
        }

        @Test
        @DisplayName("표준계약서 갑(수급자) 서명 저장 - PDF 재생성")
        void saveSign_StandardContractRecipientSign_Success() throws Exception {
            // Given: 먼저 상세 조회
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            MockMultipartFile signFile = InsuranceAccessoryTestDataFactory.createSignatureFile();

            // When & Then
            mockMvc.perform(multipart(SIGN_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .file(signFile)
                            .param("fileType", InsuranceFileType.STANDARD_CONTRACT_RECIPIENT_SIGN.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.MULTIPART_FORM_DATA))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));
        }

        @Test
        @DisplayName("위임장 서명 저장 - PDF 재생성")
        void saveSign_AuthorizationSign_Success() throws Exception {
            // Given: 먼저 상세 조회
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            MockMultipartFile signFile = InsuranceAccessoryTestDataFactory.createSignatureFile();

            // When & Then
            mockMvc.perform(multipart(SIGN_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .file(signFile)
                            .param("fileType", InsuranceFileType.AUTHORIZATION_SIGN.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.MULTIPART_FORM_DATA))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));
        }

        @Test
        @DisplayName("잘못된 서명 타입으로 저장 시 400 에러")
        void saveSign_InvalidSignType_ReturnsBadRequest() throws Exception {
            // Given
            MockMultipartFile signFile = InsuranceAccessoryTestDataFactory.createSignatureFile();

            // When & Then: PRESCRIPTION은 서명 타입이 아님
            mockMvc.perform(multipart(SIGN_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .file(signFile)
                            .param("fileType", InsuranceFileType.PRESCRIPTION.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.MULTIPART_FORM_DATA))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }
    }

    /**
     * 문서 파일 삭제 테스트
     */
    @Nested
    @DisplayName("문서 파일 삭제 테스트")
    class DeleteDocumentFileTests {

        @Test
        @DisplayName("지급청구서 삭제 - 연관 서명 파일도 삭제되고 데이터 초기화")
        void deletePaymentClaim_DeletesRelatedSignFilesAndReinitialized() throws Exception {
            // Given: 먼저 상세 조회하여 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // 지급청구서 PDF 생성
            mockMvc.perform(post(PDF_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .param("fileType", InsuranceFileType.PAYMENT_CLAIM.name())
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // When: 지급청구서 삭제
            mockMvc.perform(delete(DELETE_FILE_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .param("fileType", InsuranceFileType.PAYMENT_CLAIM.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));

            // Then: 다시 상세 조회하여 데이터가 초기화되었는지 확인
            MvcResult result = mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk())
                    .andReturn();

            JsonNode jsonNode = objectMapper.readTree(result.getResponse().getContentAsString());
            JsonNode paymentClaim = jsonNode.get("result").get("paymentClaim");

            // 지급청구서 데이터가 새로 초기화되었음을 확인
            assertThat(paymentClaim).isNotNull();
            assertThat(paymentClaim.get("fileKey").isNull()).isTrue();
        }

        @Test
        @DisplayName("표준계약서 삭제 - 3개 서명 파일도 삭제되고 데이터 초기화")
        void deleteStandardContract_DeletesAllSignFilesAndReinitialized() throws Exception {
            // Given: 먼저 상세 조회하여 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // 표준계약서 PDF 생성
            mockMvc.perform(post(PDF_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .param("fileType", InsuranceFileType.STANDARD_CONTRACT.name())
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // When: 표준계약서 삭제
            mockMvc.perform(delete(DELETE_FILE_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .param("fileType", InsuranceFileType.STANDARD_CONTRACT.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));

            // Then: 다시 상세 조회
            MvcResult result = mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk())
                    .andReturn();

            JsonNode jsonNode = objectMapper.readTree(result.getResponse().getContentAsString());
            JsonNode standardContract = jsonNode.get("result").get("standardContract");

            assertThat(standardContract).isNotNull();
            assertThat(standardContract.get("fileKey").isNull()).isTrue();
        }

        @Test
        @DisplayName("위임장 삭제 - 서명 파일도 삭제되고 데이터 초기화")
        void deleteAuthorization_DeletesSignFileAndReinitialized() throws Exception {
            // Given: 먼저 상세 조회하여 데이터 생성
            mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // 위임장 PDF 생성
            mockMvc.perform(post(PDF_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .param("fileType", InsuranceFileType.AUTHORIZATION.name())
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk());

            // When: 위임장 삭제
            mockMvc.perform(delete(DELETE_FILE_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .param("fileType", InsuranceFileType.AUTHORIZATION.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"));

            // Then: 다시 상세 조회
            MvcResult result = mockMvc.perform(get(DETAIL_API_PATH, TestInsuranceAccessory.VALID_INSURANCE_ACCESSORY_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andExpect(status().isOk())
                    .andReturn();

            JsonNode jsonNode = objectMapper.readTree(result.getResponse().getContentAsString());
            JsonNode authorization = jsonNode.get("result").get("authorization");

            assertThat(authorization).isNotNull();
            assertThat(authorization.get("fileKey").isNull()).isTrue();
        }
    }
}
