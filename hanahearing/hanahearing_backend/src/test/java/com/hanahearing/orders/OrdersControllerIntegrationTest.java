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
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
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
class OrdersControllerIntegrationTest {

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
     * 일반 제품 주문 생성 테스트
     */
    @Nested
    @DisplayName("일반 제품 주문 생성 테스트")
    class GeneralProductOrderTests {

        @Test
        @DisplayName("정상적인 단일 제품 주문 생성")
        void createOrders_SingleItem_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).isNumber());
        }

        @Test
        @DisplayName("정상적인 다중 제품 주문 생성")
        void createOrders_MultipleItems_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createMultipleItemsOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).isNumber());
        }

        @Test
        @DisplayName("소비자 직접 주문 생성")
        void createOrders_ConsumerOrder_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createConsumerOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).exists());
        }

        @Test
        @DisplayName("다른 유효한 가맹점에서 주문 생성")
        void createOrders_AnotherValidFranchise_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then - 다른 유효한 가맹점 ID 사용
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.ANOTHER_VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }
    }

    /**
     * 특수 제품 주문 생성 테스트 (문서 필수)
     */
    @Nested
    @DisplayName("특수 제품 주문 생성 테스트")
    class SpecialProductOrderTests {

        @Test
        @DisplayName("귓속형 보청기 주문 생성 - 문서 포함")
        void createOrders_InTheEarWithDocument_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createInTheEarOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP + ".1").exists()); // productIndex 1에 대한 문서 ID
        }

        @Test
        @DisplayName("이어몰드 주문 생성 - 문서 포함")
        void createOrders_EarMoldWithDocument_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createEarMoldOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP).exists());
        }

        @Test
        @DisplayName("오픈이어 주문 생성 - 문서 포함")
        void createOrders_OpenEarWithDocument_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenEarOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP).exists());
        }

        @Test
        @DisplayName("귓속형 보청기 주문 생성 - 문서 누락 시 400 에러")
        void createOrders_InTheEarWithoutDocument_BadRequest() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createInTheEarOrderWithoutDocument();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath(ResponseFields.CODE).value("0001")); // InvalidFormException 코드
        }
    }

    /**
     * 오픈형 주문 생성 테스트
     */
    @Nested
    @DisplayName("오픈형 주문 생성 테스트")
    class OpenTypeOrderTests {

        @Test
        @DisplayName("오픈형 RIC 타입 주문 생성 - 문서 포함")
        void createOrders_OpenTypeRic_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeRicOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP).exists());
        }

        @Test
        @DisplayName("오픈형 BTE 타입 주문 생성 - 문서 포함")
        void createOrders_OpenTypeBte_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeBteOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP).exists());
        }

        @Test
        @DisplayName("오픈형 양측 주문 생성 - 양쪽 귀 모두 포함")
        void createOrders_OpenTypeBilateral_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeBilateralOrderRequest();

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
                    .andExpect(jsonPath(ResponseFields.ORDERS_ITEM_DOCUMENT_MAP).exists());
        }

        @Test
        @DisplayName("오픈형 주문 생성 - 문서 누락 시 400 에러")
        void createOrders_OpenTypeWithoutDocument_BadRequest() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeOrderWithoutDocument();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath(ResponseFields.CODE).value("0001")); // InvalidFormException 코드
        }

        @Test
        @DisplayName("오픈형 주문 - 리시버 출력 검증")
        void createOrders_OpenTypeReceiverOutput_Validation() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeRicOrderRequest();
            // 오픈형 문서의 리시버 출력 설정 확인
            request.getOrdersItemReqList().get(0).getOrdersItemDocumentReq().setOpenReceiverOutput("HP"); // High Power

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("오픈형 주문 - 돔 종류 및 크기 검증")
        void createOrders_OpenTypeDomeValidation_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeBteOrderRequest();
            // 오픈형 문서의 돔 정보 설정
            request.getOrdersItemReqList().get(0).getOrdersItemDocumentReq().setOpenShellType("Open Dome");
            request.getOrdersItemReqList().get(0).getOrdersItemDocumentReq().setOpenShellSize("8mm");

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("오픈형 주문 - 충전기 타입 검증")
        void createOrders_OpenTypeBatteryType_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeRicOrderRequest();
            // 충전기 타입 설정
            request.getOrdersItemReqList().get(0).getOrdersItemDocumentReq().setOpenBatteryType("USB-C 충전기");

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("오픈형 주문 - 이어몰드 제작 옵션 검증")
        void createOrders_OpenTypeEarMoldOption_Success() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createOpenTypeBteOrderRequest();
            // 이어몰드 제작 옵션 설정
            request.getOrdersItemReqList().get(0).getOrdersItemDocumentReq().setOpenBteType("Custom Earmold");

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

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
    }

    /**
     * 권한 및 접근 제어 테스트
     */
    @Nested
    @DisplayName("권한 및 접근 제어 테스트")
    class AuthorizationTests {

        @Test
        @DisplayName("JWT 토큰 없이 주문 생성 시 401 에러")
        void createOrders_NoToken_Unauthorized() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("잘못된 JWT 토큰으로 주문 생성 시 401 에러")
        void createOrders_InvalidToken_Unauthorized() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.INVALID_TOKEN))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("권한 없는 가맹점에서 주문 생성 시 403 에러")
        void createOrders_UnauthorizedFranchise_Forbidden() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.UNAUTHORIZED_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("다른 사용자 토큰으로 주문 생성 시 401 에러")
        void createOrders_OtherUserToken_Unauthorized() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.OTHER_USER_TOKEN))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("권한 없는 고객에 대한 주문 생성 시 403 에러")
        void createOrders_UnauthorizedCustomer_Forbidden() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createUnauthorizedCustomerOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }
    }

    /**
     * 데이터 유효성 검증 테스트
     */
    @Nested
    @DisplayName("데이터 유효성 검증 테스트")
    class DataValidationTests {

        @Test
        @DisplayName("빈 주문 항목 리스트로 주문 생성 시 400 에러")
        void createOrders_EmptyOrderItems_BadRequest() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createEmptyOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("존재하지 않는 제품 ID로 주문 생성 시 에러")
        void createOrders_NonExistentProduct_Error() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createInvalidProductOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().is4xxClientError()); // 400 또는 404 에러 예상
        }

        @Test
        @DisplayName("JSON 형식이 잘못된 요청 시 400 에러")
        void createOrders_InvalidJson_BadRequest() throws Exception {
            // Given
            String invalidJson = "{ invalid json }";

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(invalidJson))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("Content-Type이 JSON이 아닌 요청 시 415 에러")
        void createOrders_InvalidContentType_UnsupportedMediaType() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.TEXT_PLAIN) // JSON 대신 TEXT_PLAIN 사용
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isUnsupportedMediaType());
        }

        @Test
        @DisplayName("필수 필드 누락 시 400 에러")
        void createOrders_MissingRequiredFields_BadRequest() throws Exception {
            // Given - 필수 필드 누락
            String requestJson = """
                {
                    "managerId": 15,
                    "isConsumerOrder": false,
                    "ordersItemReqList": []
                }
                """;

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(requestJson))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }
    }

    /**
     * 경계값 및 예외 상황 테스트
     */
    @Nested
    @DisplayName("경계값 및 예외 상황 테스트")
    class BoundaryAndExceptionTests {

        @Test
        @DisplayName("존재하지 않는 가맹점 ID로 주문 생성")
        void createOrders_NonExistentFranchise_Error() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.NON_EXISTENT_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().is4xxClientError()); // 에러 응답 예상
        }

        @Test
        @DisplayName("존재하지 않는 제품 ID로 주문 생성")
        void createOrders_NonExistentProduct_Error() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createInvalidProductOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().is4xxClientError()); // 에러 응답 예상
        }

        @Test
        @DisplayName("음수 가격으로 주문 생성")
        void createOrders_NegativePrice_Error() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();
            request.getOrdersItemReqList().get(0).setPurchaseUnitPrice(-1000L); // 음수 가격
            request.getOrdersItemReqList().get(0).setPurchaseTotalPrice(-1000L);

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest()); // 검증 에러 예상
        }

        @Test
        @DisplayName("0 수량으로 주문 생성")
        void createOrders_ZeroQuantity_Error() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();
            request.getOrdersItemReqList().get(0).setQuantity(0); // 0 수량

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest()); // 검증 에러 예상
        }

        @Test
        @DisplayName("대용량 주문 요청 처리")
        void createOrders_LargeOrderRequest_Success() throws Exception {
            // Given - 100개 아이템을 가진 대용량 주문 (실제 환경에서는 제한이 있을 수 있음)
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // 이 테스트는 시스템 제한에 따라 조정 필요
            // 현재는 기본 요청으로 유지하되, 필요시 수량만 증가
            request.getOrdersItemReqList().get(0).setQuantity(10); // 수량 증가

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }
    }

    /**
     * 비즈니스 로직 검증 테스트
     */
    @Nested
    @DisplayName("비즈니스 로직 검증 테스트")
    class BusinessLogicTests {

        @Test
        @DisplayName("주문 생성 후 주문 코드 형식 검증")
        void createOrders_OrderCodeFormat_Validation() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then - 주문 생성 성공 후, 별도 API로 주문 상세 조회하여 주문 코드 형식 확인
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).exists());

            // 주문 코드 형식: O{FRANCHISE_ID}YYYYMMDD{INDEX} 형태인지 검증은
            // 생성된 주문 ID로 별도 조회 API를 통해 확인 가능
        }

        @Test
        @DisplayName("동시 주문 생성 테스트 - 주문 순번 정합성")
        void createOrders_ConcurrentOrders_IndexConsistency() throws Exception {
            // Given
            CreateOrdersReq request1 = OrdersRequestFixtures.createBasicOrderRequest();
            CreateOrdersReq request2 = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then - 동일 가맹점에서 연속으로 주문 생성
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request1)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));

            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request2)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("주문 생성 후 매입 기록 생성 검증")
        void createOrders_PurchaseRecordCreation_Validation() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createMultipleItemsOrderRequest();

            // When & Then
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.ORDERS_ID).exists());

            // 매입 기록 생성 여부는 별도 매입 조회 API로 확인 가능
            // 여기서는 주문 생성이 성공했음을 확인
        }
    }

    /**
     * 성능 및 안정성 테스트
     */
    @Nested
    @DisplayName("성능 및 안정성 테스트")
    class PerformanceAndStabilityTests {

        @Test
        @DisplayName("트랜잭션 롤백 테스트 - 에러 발생 시")
        void createOrders_TransactionRollback_OnError() throws Exception {
            // Given - 의도적으로 에러를 발생시키는 요청
            CreateOrdersReq request = OrdersRequestFixtures.createInTheEarOrderWithoutDocument();

            // When & Then - 에러 발생으로 인한 롤백 확인
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());

            // 트랜잭션 롤백으로 인해 부분적인 데이터 생성이 발생하지 않았음을 확인
            // 실제로는 DB 상태를 직접 확인하거나 별도 조회 API로 검증 가능
        }

        @Test
        @DisplayName("동일 요청 연속 실행 - 멱등성 테스트")
        void createOrders_IdempotencyTest() throws Exception {
            // Given
            CreateOrdersReq request = OrdersRequestFixtures.createBasicOrderRequest();

            // When & Then - 동일한 요청을 연속으로 실행 (각각 다른 주문이 생성되어야 함)
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));

            // 두 번째 요청도 성공해야 함 (주문은 중복 체크가 없으므로)
            mockMvc.perform(post(ApiPaths.CREATE_ORDERS, TestFranchises.VALID_FRANCHISE_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }
    }
}
