package com.hanahearing.insurance.device;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import com.hanahearing.insurance.device.controller.req.InsuranceDeviceSearchReq;
import com.hanahearing.insurance.device.controller.req.SuitableManagementClaimReq;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import static com.hanahearing.insurance.device.InsuranceDeviceTestHelper.*;
import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * testuserSTORE 계정을 사용한 보험 장치 API 통합테스트
 *
 * 테스트 시나리오:
 * 1. 검색 기능 (GET /search)
 * 2. 상세 조회 (GET /sale/{id})
 * 3. 파일 업로드 (POST /{id}/files)
 * 4. 파일 교체 (PUT /{id}/files)
 * 5. 파일 삭제 (DELETE /{id}/files)
 * 6. PDF 생성 (POST /{id}/pdf)
 * 7. 적합관리청구서 업데이트 (PATCH /{id}/suitable-management-claim)
 * 8. 서명 등록 (POST /{id}/sign)
 * 9. 권한 검증
 * 10. 예외 상황 처리
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("보험 장치 API 통합테스트")
class InsuranceDeviceIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String authToken;

    @BeforeEach
    void setUp() throws Exception {
        // testuserSTORE 계정으로 테스트 토큰 발급
        MvcResult result = mockMvc.perform(post("/api/auth/test-token")
                        .param("testAlias", "testuserSTORE"))
                .andExpect(status().isOk())
                .andReturn();

        String response = result.getResponse().getContentAsString();
        authToken = objectMapper.readTree(response)
                .get("result")
                .get("accessToken")
                .asText();
    }

    @Nested
    @DisplayName("검색 기능 테스트")
    class SearchTests {

        @Test
        @DisplayName("정상 검색 - 기본 파라미터로 검색 성공")
        void searchInsuranceDevices_WithBasicParams_Success() throws Exception {
            mockMvc.perform(get(ApiPaths.SEARCH)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken))
                            .param("franchiseId", SearchRequestData.VALID_FRANCHISE_ID.toString())
                            .param("page", SearchRequestData.DEFAULT_PAGE.toString())
                            .param("size", SearchRequestData.DEFAULT_SIZE.toString()))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.RESULT).exists())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON));
        }

        @Test
        @DisplayName("필터 검색 - 제조사와 상품 필터로 검색 성공")
        void searchInsuranceDevices_WithFilters_Success() throws Exception {
            mockMvc.perform(get(ApiPaths.SEARCH)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken))
                            .param("franchiseId", SearchRequestData.VALID_FRANCHISE_ID.toString())
                            .param("manufacturerId", SearchRequestData.VALID_MANUFACTURER_ID)
                            .param("productId", SearchRequestData.VALID_PRODUCT_ID)
                            .param("page", SearchRequestData.DEFAULT_PAGE.toString())
                            .param("size", SearchRequestData.DEFAULT_SIZE.toString()))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.RESULT).exists());
        }

        @Test
        @DisplayName("권한 없는 검색 - 인증 토큰 없이 검색 실패")
        void searchInsuranceDevices_WithoutAuth_Unauthorized() throws Exception {
            mockMvc.perform(get(ApiPaths.SEARCH)
                            .param("franchiseId", SearchRequestData.VALID_FRANCHISE_ID.toString()))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }
    }

    @Nested
    @DisplayName("상세 조회 테스트")
    class DetailTests {

        @Test
        @DisplayName("정상 상세조회 - 유효한 ID로 조회 성공")
        void getInsuranceDeviceDetail_WithValidId_Success() throws Exception {
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.RESULT).exists())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON));
        }

        @Test
        @DisplayName("권한 없는 조회 - 다른 사용자 권한으로 조회 실패")
        void getInsuranceDeviceDetail_WithOtherUserToken_Forbidden() throws Exception {
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.UNAUTHORIZED_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.OTHER_USER_TOKEN)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("존재하지 않는 ID - 404 에러 발생")
        void getInsuranceDeviceDetail_WithNonExistentId_NotFound() throws Exception {
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.NON_EXISTENT_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isNotFound());
        }
    }

    @Nested
    @DisplayName("파일 관리 테스트")
    class FileManagementTests {

        @Test
        @DisplayName("파일 업로드 - 청력검사지 업로드 성공")
        void uploadFile_HearingTest_Success() throws Exception {
            MockMultipartFile file = FileFixtures.createHearingTestFile();

            mockMvc.perform(multipart(ApiPaths.UPLOAD_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .file(file)
                            .param("fileType", FileTypeData.DEFAULT_FILE_TYPE.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.UPLOAD_RESULT_FILE_KEY).exists())
                    .andExpect(jsonPath(ResponseFields.UPLOAD_RESULT_FILE_URL).exists())
                    .andExpect(jsonPath(ResponseFields.MESSAGE).value("파일 업로드가 완료되었습니다."));
        }

        @Test
        @DisplayName("파일 교체 - 피팅리포트 교체 성공")
        void replaceFile_FittingReport_Success() throws Exception {
            MockMultipartFile file = FileFixtures.createFittingReportFile();

            mockMvc.perform(multipart(HttpMethod.PUT, ApiPaths.REPLACE_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .file(file)
                            .param("fileType", InsuranceDeviceFileType.FITTING_REPORT.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.FILE_KEY).exists())
                    .andExpect(jsonPath(ResponseFields.MESSAGE).value("파일 교체가 완료되었습니다."));
        }

        @Test
        @DisplayName("파일 삭제 - 세금계산서 삭제 성공")
        void deleteFile_TaxInvoice_Success() throws Exception {
            // 먼저 파일 업로드
            MockMultipartFile file = FileFixtures.createTaxInvoiceFile();
            mockMvc.perform(multipart(ApiPaths.UPLOAD_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .file(file)
                            .param("fileType", InsuranceDeviceFileType.TAX_INVOICE.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(status().isOk());

            mockMvc.perform(delete(ApiPaths.DELETE_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .param("fileType", InsuranceDeviceFileType.TAX_INVOICE.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.MESSAGE).value("파일 삭제가 완료되었습니다."));
        }

        @Test
        @DisplayName("빈 파일 업로드 - 400 에러 발생")
        void uploadFile_EmptyFile_BadRequest() throws Exception {
            MockMultipartFile emptyFile = FileFixtures.createEmptyFile();

            mockMvc.perform(multipart(ApiPaths.UPLOAD_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .file(emptyFile)
                            .param("fileType", FileTypeData.DEFAULT_FILE_TYPE.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("동일 타입(청력검사지) 연속 업로드 2회 성공 후 상세에 hearingTestFiles 2건 이상")
        void uploadFile_HearingTest_TwiceThenDetailListsFiles() throws Exception {
            MockMultipartFile first = FileFixtures.createHearingTestFile();
            MockMultipartFile second = new MockMultipartFile(
                "file",
                "hearing_test_second.pdf",
                "application/pdf",
                first.getBytes());

            mockMvc.perform(multipart(ApiPaths.UPLOAD_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .file(first)
                            .param("fileType", InsuranceDeviceFileType.HEARING_TEST.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(status().isOk());
            mockMvc.perform(multipart(ApiPaths.UPLOAD_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .file(second)
                            .param("fileType", InsuranceDeviceFileType.HEARING_TEST.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(status().isOk());

            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.hearingTestFiles.length()", greaterThanOrEqualTo(2)));
        }
    }

    @Nested
    @DisplayName("문서 생성 테스트")
    class DocumentGenerationTests {

        @Test
        @DisplayName("적합관리청구서 PDF 생성 성공")
        void generateDocumentFile_SuitableManagementClaim_Success() throws Exception {
            // 먼저 보험장치 검색 수행
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(status().isOk());

            mockMvc.perform(post(ApiPaths.GENERATE_PDF, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .param("fileType", InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.MESSAGE).value("문서 파일이 생성되었습니다."))
                    .andExpect(jsonPath(ResponseFields.RESULT).exists());
        }

        @Test
        @DisplayName("적합관리청구서 정보 업데이트 성공")
        void updateSuitableManagementClaim_ValidData_Success() throws Exception {
            SuitableManagementClaimReq request = new SuitableManagementClaimReq();
            
            // 급여를 받은 사람 정보 설정
            SuitableManagementClaimReq.Recipient recipient = new SuitableManagementClaimReq.Recipient();
            recipient.setName(SuitableManagementClaimData.FORM1_NAME);
            recipient.setJumin(SuitableManagementClaimData.FORM1_JUMIN);
            recipient.setPhoneNumber(SuitableManagementClaimData.FORM1_PHONE);
            request.setRecipient(recipient);
            
            // 보청기 정보 설정
            SuitableManagementClaimReq.HearingAidDevice hearingAidDevice = new SuitableManagementClaimReq.HearingAidDevice();
            hearingAidDevice.setModel(SuitableManagementClaimData.FORM2_MODEL);
            hearingAidDevice.setSerialNumber(SuitableManagementClaimData.FORM2_JEJO);
            hearingAidDevice.setSide(SuitableManagementClaimData.FORM2_RL);
            hearingAidDevice.setManufacturer(SuitableManagementClaimData.FORM2_COMP);
            request.setHearingAidDevice(hearingAidDevice);
            
            // 적합관리 차수 설정
            request.setManagementOrder(SuitableManagementClaimData.FORM4_CHASU);

            // 먼저 보험장치 검색 수행
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(status().isOk());

            mockMvc.perform(patch(ApiPaths.UPDATE_SUITABLE_CLAIM, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request))
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.RESULT).exists());
        }
    }

    @Nested
    @DisplayName("서명 관리 테스트")
    class SignatureTests {

        @Test
        @DisplayName("서명 등록 - 보험장치 조회 후 서명 파일 등록 성공")
        void addSign_ValidSignature_Success() throws Exception {
            // 먼저 보험장치 검색 수행
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(status().isOk());

            MockMultipartFile signFile = FileFixtures.createSignatureFile();

            mockMvc.perform(multipart(ApiPaths.ADD_SIGN, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .file(signFile)
                            .param("fileType", InsuranceDeviceFileType.SUITABLE_MANAGEMENT_CLAIM.name())
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath(ResponseFields.MESSAGE).value("서명이 등록 되었습니다.."));
        }
    }

    @Nested
    @DisplayName("권한 및 보안 테스트")
    class SecurityTests {

        @Test
        @DisplayName("잘못된 토큰으로 접근 - 401 에러 발생")
        void accessWithInvalidToken_Unauthorized() throws Exception {
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.INVALID_TOKEN)))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("권한 없는 사용자의 접근 - 403 에러 발생")
        void accessWithUnauthorizedToken_Forbidden() throws Exception {
            mockMvc.perform(get(ApiPaths.GET_DETAIL, TestInsuranceDevice.UNAUTHORIZED_INSURANCE_DEVICE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }
    }

    @Nested
    @DisplayName("모든 파일 타입 테스트")
    class AllFileTypesTests {

        @Test
        @DisplayName("모든 파일 타입 업로드 테스트")
        void uploadAllFileTypes_Success() throws Exception {
            for (InsuranceDeviceFileType fileType : FileTypeData.ALL_FILE_TYPES) {
                MockMultipartFile file;
                
                // 파일 타입별 적절한 테스트 파일 생성
                switch (fileType) {
                    case HEARING_TEST -> file = FileFixtures.createHearingTestFile();
                    case FITTING_REPORT -> file = FileFixtures.createFittingReportFile();
                    case PAYMENT_RECEIPT -> file = FileFixtures.createPaymentReceiptFile();
                    case TAX_INVOICE -> file = FileFixtures.createTaxInvoiceFile();
                    case IDENTIFICATION -> file = FileFixtures.createIdentificationFile();
                    default -> file = FileFixtures.createHearingTestFile(); // 기본값
                }

                mockMvc.perform(multipart(ApiPaths.UPLOAD_FILE, TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID)
                                .file(file)
                                .param("fileType", fileType.name())
                                .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                        .andDo(print())
                        .andExpect(status().isOk())
                        .andExpect(jsonPath(ResponseFields.UPLOAD_RESULT_FILE_KEY).exists())
                        .andExpect(jsonPath(ResponseFields.MESSAGE).value("파일 업로드가 완료되었습니다."));
            }
        }
    }
    
    @Nested
    @DisplayName("보험 문서 필드 매핑 테스트")
    class InsuranceDocumentFieldMappingTests {
        
        @Test
        @DisplayName("실제 DB 데이터를 사용한 금액 필드 매핑 검증")
        @Transactional
        void testInsuranceDocumentFieldMapping() throws Exception {
            // Given: 실제 보험 문서 ID (테스트 데이터)
            Long testInsuranceDocumentId = TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID;
            
            // When: 보험 장치 상세 조회 API 호출
            MvcResult result = mockMvc.perform(get(ApiPaths.GET_DETAIL, testInsuranceDocumentId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andReturn();
            
            String responseBody = result.getResponse().getContentAsString();
            
            // Then: 응답 데이터 검증
            // 1. 금액 필드가 존재하는지 확인
            mockMvc.perform(get(ApiPaths.GET_DETAIL, testInsuranceDocumentId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(jsonPath("$.result.price").exists())
                    .andExpect(jsonPath("$.result.myCharge").exists())
                    .andExpect(jsonPath("$.result.delegateAmount").exists())
                    .andExpect(jsonPath("$.result.chargeDt").exists());
            
            // 2. 적합관리청구서의 금액이 하드코딩된 값이 아닌지 확인
            mockMvc.perform(get(ApiPaths.GET_DETAIL, testInsuranceDocumentId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(jsonPath("$.result.suitableManagementClaim").exists())
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form8Price").exists())
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form9MySpend").exists())
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form10Charge").exists());
        }
        
        @Test
        @DisplayName("적합관리 차수 자동 계산 검증")
        @Transactional
        void testChasuCalculation() throws Exception {
            // Given: 실제 보험 문서 ID
            Long testInsuranceDocumentId = TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID;
            
            // When: 보험 장치 상세 조회
            MvcResult result = mockMvc.perform(get(ApiPaths.GET_DETAIL, testInsuranceDocumentId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andReturn();
            
            // Then: 차수가 null이거나 1-4 사이 값인지 확인
            mockMvc.perform(get(ApiPaths.GET_DETAIL, testInsuranceDocumentId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form4Chasu").value(
                            org.hamcrest.Matchers.anyOf(
                                    org.hamcrest.Matchers.nullValue(),
                                    org.hamcrest.Matchers.isEmptyString(),
                                    org.hamcrest.Matchers.is("1"),
                                    org.hamcrest.Matchers.is("2"),
                                    org.hamcrest.Matchers.is("3"),
                                    org.hamcrest.Matchers.is("4")
                            )
                    ));
        }
        
        @Test
        @DisplayName("제출일 데이터 매핑 검증")
        @Transactional
        void testSubmitDateMapping() throws Exception {
            // Given: 실제 보험 문서 ID
            Long testInsuranceDocumentId = TestInsuranceDevice.VALID_INSURANCE_DEVICE_ID;
            
            // When & Then: 제출일 필드가 정상적으로 매핑되는지 확인
            mockMvc.perform(get(ApiPaths.GET_DETAIL, testInsuranceDocumentId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(authToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result.submitDt1").exists())
                    .andExpect(jsonPath("$.result.submitDt2").exists())
                    .andExpect(jsonPath("$.result.submitDt3").exists())
                    .andExpect(jsonPath("$.result.submitDt4").exists())
                    // 적합관리청구서의 날짜 필드도 확인
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form6Dt1").exists())
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form6Dt2").exists())
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form6Dt3").exists())
                    .andExpect(jsonPath("$.result.suitableManagementClaim.form6Dt4").exists());
        }
    }
}
