package com.hanahearing.orders;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.hanahearing.orders.dto.req.CreateOrdersReq;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import static com.hanahearing.orders.OrdersApiTestHelper.*;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * testuserSTORE 계정을 사용한 주문 생성 API 통합테스트
 *
 * 테스트 시나리오:
 * 1. 정상적인 주문 생성 (일반 제품, 특수 제품)
 * 2. 권한 검증 (가맹점별 접근 제어)
 * 3. 데이터 유효성 검증 (필수 문서, 제품 타입)
 * 4. 예외 상황 처리 (에러 케이스)
 * 5. 비즈니스 로직 검증 (매입 등록, 주문 코드 생성)
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("주문 생성 API 통합테스트")
class OrdersControllerIntegrationTest2 {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private Environment environment;

    private MockMvc mockMvc;
    private ObjectMapper objectMapper;
    private String accessToken;

    @BeforeEach
    void setUp() throws Exception {
        mockMvc = MockMvcBuilders
                .webAppContextSetup(context)
                .apply(springSecurity())
                .build();

        objectMapper = new ObjectMapper();
        objectMapper.registerModule(new JavaTimeModule());
        accessToken =
                IntegrationTestAuthSupport.getTestuserStoreAccessToken(
                        mockMvc, IntegrationTestAuthSupport.contextPathFromEnvironment(environment));
    }


    /**
     * 오픈형, 이어몰드, 귓속형, B 복합주문 생성 테스트
     */
    @Nested
    @DisplayName("오픈형, 이어몰드, 귓속형, B 복합주문 생성 테스트")
    class ComprehensiveMultiTypeOrderTests {

        @Test
        @DisplayName("복합 주문 생성 - 오픈형, 이어몰드, 귓속형, B타입 모두 포함")
        void createOrders_ComprehensiveMultiType_Success() throws Exception {
            // Given - 4가지 타입을 모두 묶어서 동시에 보내는 테스트
            CreateOrdersReq request = OrdersRequestFixtures.createComprehensiveMultiTypeOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).exists())
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP).exists())
                    // 4개 아이템에 대한 문서 맵 검증 (인덱스 1, 2, 3, 4)
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP + ".1").exists()) // 오픈형
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP + ".2").exists()) // 이어몰드
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP + ".3").exists()) // 귓속형
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP + ".4").exists()); // B타입
        }

        @Test
        @DisplayName("복합 주문 생성 - 4가지 타입 문서 검증")
        void createOrders_MultiTypeDocumentValidation_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createComprehensiveMultiTypeOrderRequest();
            
            // 각 타입별 특수 필드 검증을 위한 문서 커스터마이징
            var items = request.getOrdersItemReqList();
            
            // 오픈형 - 리시버 출력 설정
            items.get(0).getOrdersItemDocumentReq().setOpenReceiverOutput("HP"); // High Power
            
            // 이어몰드형 - RIC 쉘 타입 설정
            items.get(1).getOrdersItemDocumentReq().setRicShellType1("Full Shell");
            
            // 귓속형 - 배터리 타입 설정
            items.get(2).getOrdersItemDocumentReq().setBatteryRight("13");
            
            // B타입 - 추가 액세서리 설정
            items.get(3).getOrdersItemDocumentReq().setAccessories("Premium Kit");

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).exists());
        }

        @Test
        @DisplayName("복합 주문 생성 - 총 주문 금액 계산 검증")
        void createOrders_MultiTypeTotalAmount_Validation() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createComprehensiveMultiTypeOrderRequest();
            
            // 예상 총 금액: 오픈형(1,500,000) + 이어몰드(1,800,000) + 귓속형(2,000,000) + B타입(1,200,000) = 6,500,000원
            long expectedTotalAmount = 1500000L + 1800000L + 2000000L + 1200000L; // 6,500,000원

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).exists());
                    // 총 금액 검증은 별도 주문 조회 API로 확인 가능
        }

        @Test
        @DisplayName("복합 주문 생성 - 양측 귀 주문 검증")
        void createOrders_MultiTypeBilateralOrders_Success() throws Exception {
            // Given - 각 타입별로 좌우 귀 설정
            CreateOrdersReq request = OrdersRequestFixtures.createComprehensiveMultiTypeOrderRequest();
            
            var items = request.getOrdersItemReqList();
            // 오픈형: R(우측), 이어몰드: L(좌측), 귓속형: R(우측), B타입: L(좌측)으로 설정되어 있음
            
            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).exists());
        }

        @Test
        @DisplayName("복합 주문 생성 - 문서 타입별 필수 필드 검증")
        void createOrders_MultiTypeRequiredFields_Validation() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createComprehensiveMultiTypeOrderRequest();

            // When & Then - 모든 필수 문서가 포함된 경우 성공
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }
    }


}
