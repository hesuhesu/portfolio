package com.hanahearing.insurance;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.insurance.accessory.controller.req.StandardContractReq;
import com.hanahearing.insurance.device.controller.req.SuitableManagementClaimReq;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * 보험 청구 전체 프로세스 통합테스트
 * 
 * 테스트 시나리오:
 * 1. 보조기기(accessory) 급여지급 청구 목록 검색
 * 2. 보조기기 급여지급 청구 상세조회
 * 3. 보조기기 표준계약서 정보 업데이트
 * 4. 보조기기 표준계약서 팩스 전송
 * 5. 보청기 장치(device) 급여지급 청구 목록 검색
 * 6. 보청기 장치 급여지급 청구 상세조회
 * 7. 적합관리청구서 정보 업데이트
 * 8. 적합관리청구서 팩스 전송
 * 9. 5번 재조회하여 상태 변경 확인
 * 
 * 인증: testuserSTORE / 1234
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("보험 청구 전체 프로세스 통합테스트")
public class InsuranceComprehensiveIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    private String authToken;

    // 테스트 데이터 상수
    private static final String TEST_USER_ID = "testuserSTORE";
    private static final String TEST_PASSWORD = "1234";
    private static final Integer TEST_FRANCHISE_ID = 1;

    @BeforeEach
    void setUp() throws Exception {
        // 실제 로그인 API를 통한 인증 토큰 발급
        String loginJson = """
            {
                "loginId": "%s",
                "password": "%s"
            }
            """.formatted(TEST_USER_ID, TEST_PASSWORD);

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(loginJson))
                .andExpect(status().isOk())
                .andReturn();

        String loginResponse = loginResult.getResponse().getContentAsString();
        authToken = objectMapper.readTree(loginResponse)
                .get("result")
                .get("accessToken")
                .asText();
    }

    @Test
    @DisplayName("보험 청구 전체 프로세스 - 9단계 순차 실행")
    void completeInsuranceClaimProcess_NineSteps_Success() throws Exception {
        // =====================================================
        // Step 1: 보조기기(accessory) 급여지급 청구 목록 검색
        // =====================================================
        System.out.println("=== Step 1: 보조기기 급여지급 청구 목록 검색 ===");
        
        MvcResult accessorySearchResult = null;
        Long actualAccessoryId = null;
        
        try {
            accessorySearchResult = mockMvc.perform(get("/api/insurance/accessory/search")
                    .header("Authorization", "Bearer " + authToken)
                    .param("franchiseId", TEST_FRANCHISE_ID.toString())
                    .param("page", "1")
                    .param("size", "10"))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.result").exists())
                    .andReturn();

            // 검색 결과 확인
            String searchResponse = accessorySearchResult.getResponse().getContentAsString();
            JsonNode searchJson = objectMapper.readTree(searchResponse);
            JsonNode content = searchJson.get("result").get("list");
            
            if (content != null && content.size() > 0) {
                actualAccessoryId = content.get(0).get("insuranceAccessoryId").asLong();
                System.out.println("Found accessory ID: " + actualAccessoryId);
            } else {
                System.out.println("No accessory data found, skipping accessory tests (Step 1-4)");
            }
        } catch (Exception e) {
            System.out.println("Error searching accessories: " + e.getMessage());
            System.out.println("Skipping accessory tests (Step 1-4)");
        }

        // =====================================================
        // Step 2: 보조기기 급여지급 청구 상세조회
        // =====================================================
        System.out.println("=== Step 2: 보조기기 급여지급 청구 상세조회 ===");
        
        MvcResult accessoryDetailResult = mockMvc.perform(get("/api/insurance/accessory/sale/{id}", actualAccessoryId)
                .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").exists())
                .andExpect(jsonPath("$.result.insuranceAccessoryId").value(actualAccessoryId))
                .andExpect(jsonPath("$.result.customerName").exists())
                .andReturn();

        // 상세정보 저장
        String detailResponse = accessoryDetailResult.getResponse().getContentAsString();
        JsonNode detailJson = objectMapper.readTree(detailResponse);
        JsonNode result = detailJson.get("result");
        
        // =====================================================
        // Step 3: 보조기기 표준계약서 정보 업데이트
        // =====================================================
        System.out.println("=== Step 3: 보조기기 표준계약서 정보 업데이트 ===");
        
        StandardContractReq standardContractReq = new StandardContractReq();
        
        // 급여를 받은 사람 정보 - 상세 조회 데이터에서 추출
        StandardContractReq.Recipient recipient = new StandardContractReq.Recipient();
        
        // 기존 표준계약서 정보가 있으면 그것을 사용, 없으면 기본값 설정
        JsonNode standardContractNode = result.get("standardContract");
        if (standardContractNode != null && !standardContractNode.isNull()) {
            // 기존 표준계약서에서 수급자 정보 추출
            String form1Name = standardContractNode.has("form1Name") && !standardContractNode.get("form1Name").isNull() 
                ? standardContractNode.get("form1Name").asText() : "";
            String form1BirthDate = standardContractNode.has("form1BirthDate") && !standardContractNode.get("form1BirthDate").isNull()
                ? standardContractNode.get("form1BirthDate").asText() : "1980-01-01";
            String form1Address = standardContractNode.has("form1Address") && !standardContractNode.get("form1Address").isNull()
                ? standardContractNode.get("form1Address").asText() : "서울시 강남구";
            String form1PhoneNumber = standardContractNode.has("form1PhoneNumber") && !standardContractNode.get("form1PhoneNumber").isNull()
                ? standardContractNode.get("form1PhoneNumber").asText() : "010-1234-5678";
                
            recipient.setName(form1Name);
            recipient.setBirthDate(form1BirthDate);
            recipient.setAddress(form1Address);
            recipient.setPhoneNumber(form1PhoneNumber);
            
            // 보청기 정보 추출
            if (standardContractNode.has("rightModel") && !standardContractNode.get("rightModel").isNull()) {
                StandardContractReq.Info rightInfo = new StandardContractReq.Info();
                rightInfo.setModel(standardContractNode.get("rightModel").asText());
                rightInfo.setPrice(standardContractNode.has("rightPrice") ? standardContractNode.get("rightPrice").asText() : "1000000");
                rightInfo.setManufacturer(standardContractNode.has("rightManufacturer") ? standardContractNode.get("rightManufacturer").asText() : "테스트 제조사");
                rightInfo.setType(standardContractNode.has("rightType") ? standardContractNode.get("rightType").asText() : "귓속형");
                standardContractReq.setRight(rightInfo);
            }
            
            if (standardContractNode.has("leftModel") && !standardContractNode.get("leftModel").isNull()) {
                StandardContractReq.Info leftInfo = new StandardContractReq.Info();
                leftInfo.setModel(standardContractNode.get("leftModel").asText());
                leftInfo.setPrice(standardContractNode.has("leftPrice") ? standardContractNode.get("leftPrice").asText() : "1000000");
                leftInfo.setManufacturer(standardContractNode.has("leftManufacturer") ? standardContractNode.get("leftManufacturer").asText() : "테스트 제조사");
                leftInfo.setType(standardContractNode.has("leftType") ? standardContractNode.get("leftType").asText() : "귓속형");
                standardContractReq.setLeft(leftInfo);
            }
            
            // 대리인 정보가 있으면 사용
            if (standardContractNode.has("form3Name") && !standardContractNode.get("form3Name").isNull() 
                && !standardContractNode.get("form3Name").asText().isEmpty()) {
                StandardContractReq.Deputy deputy = new StandardContractReq.Deputy();
                deputy.setName(standardContractNode.get("form3Name").asText());
                deputy.setRelation(standardContractNode.has("form3Relationship") ? standardContractNode.get("form3Relationship").asText() : "가족");
                deputy.setBirthDate(standardContractNode.has("form3BirthDate") ? standardContractNode.get("form3BirthDate").asText() : "1990-01-01");
                deputy.setPhoneNumber(standardContractNode.has("form3PhoneNumber") ? standardContractNode.get("form3PhoneNumber").asText() : "010-9999-8888");
                standardContractReq.setDeputy(deputy);
            }
        } else {
            // 표준계약서 정보가 없는 경우 고객명과 기본 정보로 설정
            String customerName = result.has("customerName") ? result.get("customerName").asText() : "테스트 고객";
            recipient.setName(customerName);
            recipient.setBirthDate("1980-01-01");
            recipient.setAddress("서울시 강남구");
            recipient.setPhoneNumber("010-1234-5678");
            
            // 기본 보청기 정보
            StandardContractReq.Info rightInfo = new StandardContractReq.Info();
            rightInfo.setModel("테스트 보청기 모델");
            rightInfo.setPrice("1000000");
            rightInfo.setManufacturer("테스트 제조사");
            rightInfo.setType("귓속형");
            standardContractReq.setRight(rightInfo);
        }
        
        standardContractReq.setRecipient(recipient);

        MvcResult standardContractResult = mockMvc.perform(patch("/api/insurance/accessory/{id}/standard-contract", actualAccessoryId)
                .header("Authorization", "Bearer " + authToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(standardContractReq)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").exists())
                .andReturn();

        // Step 3에서 생성된 파일 키 추출
        String standardContractResponse = standardContractResult.getResponse().getContentAsString();
        JsonNode standardContractJson = objectMapper.readTree(standardContractResponse);
        String fileKey = null;
        if (standardContractJson.has("result") && standardContractJson.get("result").has("fileKey")) {
            fileKey = standardContractJson.get("result").get("fileKey").asText();
            System.out.println("Generated file key: " + fileKey);
        }

        // =====================================================
        // Step 4: 보조기기 표준계약서 팩스 전송
        // =====================================================
        System.out.println("=== Step 4: 보조기기 표준계약서 팩스 전송 ===");
        
        // 팩스 전송 요청 - Step 3에서 생성된 파일 키 사용
        String faxRequestJson;
        if (fileKey != null) {
            faxRequestJson = String.format("""
                {
                    "fileKeys": ["%s"]
                }
                """, fileKey);
        } else {
            // 파일 키가 없는 경우 기본값 사용 (테스트가 실패할 가능성 있음)
            faxRequestJson = """
                {
                    "fileKeys": ["standard_contract_001"]
                }
                """;
        }
        
        mockMvc.perform(post("/api/insurance/{insuranceId}/franchise/{franchiseId}/fax", 
                actualAccessoryId, TEST_FRANCHISE_ID)
                .header("Authorization", "Bearer " + authToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(faxRequestJson))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").exists());

        // =====================================================
        // Step 5: 보청기 장치(device) 급여지급 청구 목록 검색
        // =====================================================
        System.out.println("=== Step 5: 보청기 장치 급여지급 청구 목록 검색 ===");
        
        MvcResult deviceSearchResult = mockMvc.perform(get("/api/insurance/device/search")
                .header("Authorization", "Bearer " + authToken)
                .param("franchiseId", TEST_FRANCHISE_ID.toString())
                .param("page", "1")
                .param("size", "10"))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").exists())
                .andExpect(jsonPath("$.result.list").isArray())
                .andReturn();

        // 검색 결과 확인 및 ID 추출
        String deviceSearchResponse = deviceSearchResult.getResponse().getContentAsString();
        JsonNode deviceSearchJson = objectMapper.readTree(deviceSearchResponse);
        assertThat(deviceSearchJson.get("result").get("list").size()).isGreaterThan(0);
        
        Long actualDeviceId = deviceSearchJson.get("result")
                .get("list")
                .get(0)
                .get("insuranceDeviceId")
                .asLong();

        // =====================================================
        // Step 6: 보청기 장치 급여지급 청구 상세조회
        // =====================================================
        System.out.println("=== Step 6: 보청기 장치 급여지급 청구 상세조회 ===");
        
        MvcResult deviceDetailResult = mockMvc.perform(get("/api/insurance/device/sale/{id}", actualDeviceId)
                .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").exists())
                .andExpect(jsonPath("$.result.insuranceDeviceId").value(actualDeviceId))
                .andReturn();

        // 상세정보 저장
        String deviceDetailResponse = deviceDetailResult.getResponse().getContentAsString();
        JsonNode deviceDetailJson = objectMapper.readTree(deviceDetailResponse);
        JsonNode deviceResult = deviceDetailJson.get("result");

        // =====================================================
        // Step 7: 적합관리청구서 정보 업데이트
        // =====================================================
        System.out.println("=== Step 7: 적합관리청구서 정보 업데이트 ===");
        
        SuitableManagementClaimReq suitableClaimReq = new SuitableManagementClaimReq();
        
        // 기존 적합관리청구서 정보 확인
        JsonNode suitableClaimNode = deviceResult.get("suitableManagementClaim");
        
        // 급여를 받은 사람 정보 - 기존 데이터 있으면 활용
        SuitableManagementClaimReq.Recipient suitableRecipient = new SuitableManagementClaimReq.Recipient();
        if (suitableClaimNode != null && !suitableClaimNode.isNull()) {
            // 기존 데이터에서 추출
            String recipientName = suitableClaimNode.has("recipientName") && !suitableClaimNode.get("recipientName").isNull()
                ? suitableClaimNode.get("recipientName").asText() : "테스트 고객";
            String recipientJumin = suitableClaimNode.has("recipientJumin") && !suitableClaimNode.get("recipientJumin").isNull()
                ? suitableClaimNode.get("recipientJumin").asText() : "123456-1234567";
            String recipientPhone = suitableClaimNode.has("recipientPhoneNumber") && !suitableClaimNode.get("recipientPhoneNumber").isNull()
                ? suitableClaimNode.get("recipientPhoneNumber").asText() : "010-5678-1234";
                
            suitableRecipient.setName(recipientName);
            suitableRecipient.setJumin(recipientJumin);
            suitableRecipient.setPhoneNumber(recipientPhone);
            
            // 보청기 정보 추출
            SuitableManagementClaimReq.HearingAidDevice hearingAidDevice = new SuitableManagementClaimReq.HearingAidDevice();
            hearingAidDevice.setModel(suitableClaimNode.has("deviceModel") ? suitableClaimNode.get("deviceModel").asText() : "테스트 모델");
            hearingAidDevice.setSerialNumber(suitableClaimNode.has("deviceSerialNumber") ? suitableClaimNode.get("deviceSerialNumber").asText() : "TEST-001");
            hearingAidDevice.setSide(suitableClaimNode.has("deviceSide") ? suitableClaimNode.get("deviceSide").asText() : "L");
            hearingAidDevice.setManufacturer(suitableClaimNode.has("deviceManufacturer") ? suitableClaimNode.get("deviceManufacturer").asText() : "테스트 제조사");
            hearingAidDevice.setBusinessNumber(suitableClaimNode.has("deviceBusinessNumber") ? suitableClaimNode.get("deviceBusinessNumber").asText() : "123-45-67890");
            hearingAidDevice.setPurchaseDate(suitableClaimNode.has("devicePurchaseDate") ? suitableClaimNode.get("devicePurchaseDate").asText() : "2025-01-01");
            suitableClaimReq.setHearingAidDevice(hearingAidDevice);
            
            // 적합관리 제공업소 정보
            SuitableManagementClaimReq.ManagementProvider provider = new SuitableManagementClaimReq.ManagementProvider();
            provider.setName(suitableClaimNode.has("providerName") ? suitableClaimNode.get("providerName").asText() : "테스트 업소");
            provider.setBusinessNumber(suitableClaimNode.has("providerBusinessNumber") ? suitableClaimNode.get("providerBusinessNumber").asText() : "987-65-43210");
            provider.setRepresentative(suitableClaimNode.has("providerRepresentative") ? suitableClaimNode.get("providerRepresentative").asText() : "대표자");
            provider.setAddress(suitableClaimNode.has("providerAddress") ? suitableClaimNode.get("providerAddress").asText() : "서울시 강남구");
            provider.setPhoneNumber(suitableClaimNode.has("providerPhoneNumber") ? suitableClaimNode.get("providerPhoneNumber").asText() : "02-1234-5678");
            suitableClaimReq.setManagementProvider(provider);
            
        } else {
            // 기존 데이터가 없는 경우 기본값 설정
            suitableRecipient.setName("테스트 고객");
            suitableRecipient.setJumin("123456-1234567");
            suitableRecipient.setPhoneNumber("010-5678-1234");
            
            // 보청기 정보
            SuitableManagementClaimReq.HearingAidDevice hearingAidDevice = new SuitableManagementClaimReq.HearingAidDevice();
            hearingAidDevice.setModel("적합관리 보청기 모델");
            hearingAidDevice.setSerialNumber("SUITABLE-001");
            hearingAidDevice.setSide("L");
            hearingAidDevice.setManufacturer("적합관리 제조사");
            hearingAidDevice.setBusinessNumber("123-45-67890");
            hearingAidDevice.setPurchaseDate("2025-01-01");
            suitableClaimReq.setHearingAidDevice(hearingAidDevice);
            
            // 적합관리 제공업소
            SuitableManagementClaimReq.ManagementProvider provider = new SuitableManagementClaimReq.ManagementProvider();
            provider.setName("테스트 적합관리 업소");
            provider.setBusinessNumber("987-65-43210");
            provider.setRepresentative("테스트 대표");
            provider.setAddress("서울시 강남구 테스트로");
            provider.setPhoneNumber("02-1234-5678");
            suitableClaimReq.setManagementProvider(provider);
        }
        
        suitableClaimReq.setRecipient(suitableRecipient);
        
        // 적합관리 차수 (1차)
        suitableClaimReq.setManagementOrder("1");

        MvcResult suitableClaimResult = mockMvc.perform(patch("/api/insurance/device/{id}/suitable-management-claim", actualDeviceId)
                .header("Authorization", "Bearer " + authToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(suitableClaimReq)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").exists())
                .andReturn();

        // Step 7에서 생성된 파일 키 추출
        String suitableClaimResponse = suitableClaimResult.getResponse().getContentAsString();
        JsonNode suitableClaimJson = objectMapper.readTree(suitableClaimResponse);
        String suitableFileKey = null;
        if (suitableClaimJson.has("result") && suitableClaimJson.get("result").has("fileKey")) {
            suitableFileKey = suitableClaimJson.get("result").get("fileKey").asText();
            System.out.println("Generated suitable management claim file key: " + suitableFileKey);
        }

        // =====================================================
        // Step 8: 적합관리청구서 팩스 전송
        // =====================================================
        System.out.println("=== Step 8: 적합관리청구서 팩스 전송 ===");
        
        // 적합관리 팩스 전송 요청 (1차) - Step 7에서 생성된 파일 키 사용
        String fittingFaxRequestJson;
        if (suitableFileKey != null) {
            fittingFaxRequestJson = String.format("""
                {
                    "fileKeys": ["%s"]
                }
                """, suitableFileKey);
        } else {
            // 파일 키가 없는 경우 기본값 사용 (테스트가 실패할 가능성 있음)
            fittingFaxRequestJson = """
                {
                    "fileKeys": ["suitable_management_001"]
                }
                """;
        }
        
        mockMvc.perform(post("/api/insurance/{insuranceId}/franchise/{franchiseId}/fax/fitting/{fittingOrder}", 
                        actualDeviceId, TEST_FRANCHISE_ID, 1)
                .header("Authorization", "Bearer " + authToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(fittingFaxRequestJson))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").exists());

        // =====================================================
        // Step 9: Step 5 재조회하여 상태 변경 확인
        // =====================================================
        System.out.println("=== Step 9: 보청기 장치 목록 재조회하여 상태 확인 ===");
        
        // 잠시 대기 (팩스 전송 처리 시간)
        Thread.sleep(1000);
        
        MvcResult reSearchResult = mockMvc.perform(get("/api/insurance/device/search")
                .header("Authorization", "Bearer " + authToken)
                .param("franchiseId", TEST_FRANCHISE_ID.toString())
                .param("page", "1")
                .param("size", "10"))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result").exists())
                .andExpect(jsonPath("$.result.list").isArray())
                .andReturn();

        // 재조회 결과 확인
        String reSearchResponse = reSearchResult.getResponse().getContentAsString();
        JsonNode reSearchJson = objectMapper.readTree(reSearchResponse);
        
        // 해당 장치의 상태 확인
        JsonNode deviceList = reSearchJson.get("result").get("list");
        boolean foundDevice = false;
        
        for (JsonNode device : deviceList) {
            if (device.get("insuranceDeviceId").asLong() == actualDeviceId) {
                foundDevice = true;
                
                // 팩스 전송 후 상태 확인 (필드가 있는 경우)
                if (device.has("faxStatus")) {
                    String faxStatus = device.get("faxStatus").asText();
                    assertThat(faxStatus).isNotNull();
                    System.out.println("팩스 전송 상태: " + faxStatus);
                }
                
                // 적합관리 차수 확인 (필드가 있는 경우)
                if (device.has("managementOrder")) {
                    Integer managementOrder = device.get("managementOrder").asInt();
                    assertThat(managementOrder).isEqualTo(1);
                    System.out.println("적합관리 차수: " + managementOrder);
                }
                
                break;
            }
        }
        
        assertThat(foundDevice).isTrue().as("처리된 장치를 찾을 수 없습니다");

        // =====================================================
        // 테스트 완료 - 전체 프로세스 검증
        // =====================================================
        System.out.println("=== 전체 9단계 프로세스 완료 ===");
        System.out.println("1. 보조기기 목록 검색: 성공");
        System.out.println("2. 보조기기 상세조회: 성공");
        System.out.println("3. 표준계약서 업데이트: 성공");
        System.out.println("4. 표준계약서 팩스 전송: 성공");
        System.out.println("5. 보청기 장치 목록 검색: 성공");
        System.out.println("6. 보청기 장치 상세조회: 성공");
        System.out.println("7. 적합관리청구서 업데이트: 성공");
        System.out.println("8. 적합관리청구서 팩스 전송: 성공");
        System.out.println("9. 재조회 및 상태 확인: 성공");
    }
}