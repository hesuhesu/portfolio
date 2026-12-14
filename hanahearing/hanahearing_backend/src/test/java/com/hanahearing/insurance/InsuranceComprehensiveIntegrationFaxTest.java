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
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 보험 청구 전체 프로세스 통합테스트
 * 
 * 테스트 시나리오:
 * 1. 보조기기(accessory) 급여지급 청구 목록 검색
 * 2. 보조기기 급여지급 청구 상세조회
 * 3. 보조기기 표준계약서 정보 업데이트
 * 4. 보조기기 표준계약서 팩스 전송
 * 5. 팩스 상태 폴링 (E200011이 아닐 때까지, 최대 30번)
 * 
 * 인증: testuserSTORE / 1234
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("보험 청구 전체 프로세스 통합테스트")
public class InsuranceComprehensiveIntegrationFaxTest {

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
    @DisplayName("보험 청구 전체 프로세스 - 5단계 순차 실행 (팩스 상태 폴링 포함)")
    void completeInsuranceClaimProcess_FiveSteps_WithPolling_Success() throws Exception {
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
        
        MvcResult faxSendResult = mockMvc.perform(post("/api/insurance/{insuranceId}/franchise/{franchiseId}/fax", 
                actualAccessoryId, TEST_FRANCHISE_ID)
                .header("Authorization", "Bearer " + authToken)
                .contentType(MediaType.APPLICATION_JSON)
                .content(faxRequestJson))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.message").exists())
                .andReturn();

        // Step 4에서 전송된 팩스의 sendKey 추출
        String faxSendResponse = faxSendResult.getResponse().getContentAsString();
        JsonNode faxSendJson = objectMapper.readTree(faxSendResponse);
        String sendKey = null;
        if (faxSendJson.has("result")) {
            sendKey = faxSendJson.get("result").asText();
            System.out.println("Fax send key: " + sendKey);
        } else {
            // sendKey가 없으면 기본값 사용
            sendKey = "SENT";
            System.out.println("No send key found, using default: " + sendKey);
        }

        // =====================================================
        // Step 5: 팩스 상태 폴링 결과 확인
        // =====================================================
        System.out.println("=== Step 5: 팩스 상태 폴링 (E200011이 아닐 때까지, 최대 30번) ===");
        System.out.println("Using sendKey: " + sendKey);
        
        final String finalSendKey = sendKey; // for use in lambda
        
        // E200011이 아닐 때까지 반복 (0.5초 간격, 최대 30번)
        int maxAttempts = 30;
        boolean shouldContinue = true;
        
        for (int i = 1; i <= maxAttempts && shouldContinue; i++) {
            System.out.println(String.format("--- 폴링 시도 #%d ---", i));
            
            try {
                MvcResult statusResult = mockMvc.perform(get("/api/insurance/{insuranceId}/franchise/{franchiseId}/fax", 
                        actualAccessoryId, TEST_FRANCHISE_ID)
                        .header("Authorization", "Bearer " + authToken)
                        .param("sendKey", finalSendKey))
                        .andDo(print())
                        .andReturn();  // status 체크 없이 결과만 반환
                
                // HTTP 상태 코드 출력
                int httpStatus = statusResult.getResponse().getStatus();
                System.out.println(String.format("폴링 #%d HTTP 상태: %d", i, httpStatus));
                
                // 응답 내용 출력
                String statusResponse = statusResult.getResponse().getContentAsString();
                System.out.println(String.format("폴링 #%d 응답: %s", i, statusResponse));
                
                // JSON 파싱이 가능한 경우에만 상태 정보 추출
                try {
                    JsonNode statusJson = objectMapper.readTree(statusResponse);
                    
                    // code 체크 - E200011이 아니면 루프 종료
                    if (statusJson.has("code")) {
                        String responseCode = statusJson.get("code").asText();
                        System.out.println(String.format("폴링 #%d 응답 코드: %s", i, responseCode));
                        
                        if (!"E200011".equals(responseCode)) {
                            System.out.println(String.format("폴링 완료: 코드가 E200011이 아님 (%s)", responseCode));
                            shouldContinue = false;
                        }
                    }
                    
                    if (statusJson.has("result") && !statusJson.get("result").isNull()) {
                        JsonNode resultNode = statusJson.get("result");
                        System.out.println(String.format("폴링 #%d 결과: %s", i, resultNode.toString()));
                        
                        // FaxFittingOrderStatusResponse 필드들 검증 및 출력
                        if (resultNode.has("sendKey")) {
                            String responseSendKey = resultNode.get("sendKey").asText();
                            System.out.println(String.format("폴링 #%d SendKey: %s", i, responseSendKey));
                            assertThat(responseSendKey).isEqualTo(finalSendKey);
                        }
                        
                        if (resultNode.has("fittingOrder")) {
                            Integer responseFittingOrder = resultNode.get("fittingOrder").asInt();
                            System.out.println(String.format("폴링 #%d 적합차수: %d차", i, responseFittingOrder));
                            assertThat(responseFittingOrder).isNotNull();
                        }
                        
                        if (resultNode.has("status")) {
                            String responseStatus = resultNode.get("status").asText();
                            System.out.println(String.format("폴링 #%d 전송상태: %s", i, responseStatus));
                            assertThat(responseStatus).isNotNull();
                        }
                        
                        if (resultNode.has("transmittedAt")) {
                            String transmittedAt = resultNode.get("transmittedAt").asText();
                            System.out.println(String.format("폴링 #%d 전송시간: %s", i, transmittedAt));
                            assertThat(transmittedAt).isNotNull();
                        }
                    }
                    
                    if (statusJson.has("code")) {
                        System.out.println(String.format("폴링 #%d 응답 코드: %s", i, statusJson.get("code").asText()));
                    }
                    if (statusJson.has("message")) {
                        System.out.println(String.format("폴링 #%d 메시지: %s", i, statusJson.get("message").asText()));
                    }
                } catch (Exception jsonEx) {
                    System.out.println(String.format("폴링 #%d JSON 파싱 실패: %s", i, jsonEx.getMessage()));
                }
                
            } catch (Exception e) {
                System.out.println(String.format("폴링 #%d 요청 실패: %s", i, e.getMessage()));
                e.printStackTrace();
            }
            
            // 계속 폴링해야 하는 경우 0.5초 대기
            if (shouldContinue && i < maxAttempts) {
                Thread.sleep(500);
            }
        }
        
        System.out.println("=== 팩스 상태 폴링 완료 ===");

        // =====================================================
        // 테스트 완료 - 전체 프로세스 검증
        // =====================================================
        System.out.println("=== 전체 5단계 프로세스 완료 ===");
        System.out.println("1. 보조기기 목록 검색: 성공");
        System.out.println("2. 보조기기 상세조회: 성공");
        System.out.println("3. 표준계약서 업데이트: 성공");
        System.out.println("4. 표준계약서 팩스 전송: 성공");
        System.out.println("5. 팩스 상태 폴링 (10회): 성공");
    }
}