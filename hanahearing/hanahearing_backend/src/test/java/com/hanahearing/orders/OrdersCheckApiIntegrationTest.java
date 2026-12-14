package com.hanahearing.orders;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

import java.sql.Timestamp;

import static com.hanahearing.orders.OrdersApiTestHelper.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * OrdersController.check API 통합테스트
 * 
 * 테스트 목적:
 * - 주문 처리 상태 확인 API의 정상 동작 검증
 * - 권한 검증 (주문에 대한 접근 권한)
 * - DB 업데이트 검증 (checked_id, checked_at)
 * 
 * 테스트 사용자: testuserSTORE (userId: 15)
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("주문 확인(check) API 통합테스트")
class OrdersCheckApiIntegrationTest {

    @Autowired
    private WebApplicationContext context;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private Environment environment;

    private MockMvc mockMvc;
    private String accessToken;

    // 테스트용 주문 ID (실제 DB에 존재하는 주문)
    private static final Long EXISTING_ORDER_ID = 1L;
    private static final Long NON_EXISTENT_ORDER_ID = 999999L;
    private static final Long UNAUTHORIZED_ORDER_ID = 2L; // 다른 가맹점의 주문

    @BeforeEach
    void setUp() throws Exception {
        mockMvc = MockMvcBuilders
                .webAppContextSetup(context)
                .apply(springSecurity())
                .build();
        accessToken =
                IntegrationTestAuthSupport.getTestuserStoreAccessToken(
                        mockMvc, IntegrationTestAuthSupport.contextPathFromEnvironment(environment));
    }

    @Nested
    @DisplayName("정상 시나리오")
    class SuccessScenarios {

        @Test
        @DisplayName("권한이 있는 주문에 대해 check 처리가 정상적으로 수행된다")
        void checkOrder_WithValidAuth_Success() throws Exception {
            // Given
            // 테스트 데이터 준비 - 가맹점 4번에 속한 주문 생성
            Long ordersId = createTestOrder();

            // 처리 전 상태 확인
            assertOrderNotChecked(ordersId);

            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", ordersId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.code").value("0000"))
                    .andExpect(jsonPath("$.message").value("처리되었습니다."));

            // DB 검증
            assertOrderChecked(ordersId, TestUser.USER_ID);
        }

        @Test
        @DisplayName("이미 처리된 주문은 예외처리")
        void checkOrder_AlreadyChecked_Success() throws Exception {
            // Given
            Long ordersId = createTestOrder();
            
            // 첫 번째 check 처리
            mockMvc.perform(post("/api/orders/{ordersId}/check", ordersId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andExpect(status().isOk());

            // 처리 시간 기록
            Timestamp firstCheckedAt = getCheckedAt(ordersId);
            assertNotNull(firstCheckedAt);

            // 잠시 대기 (시간 차이를 만들기 위해)
            Thread.sleep(100);

            // When - 두 번째 check 처리
            mockMvc.perform(post("/api/orders/{ordersId}/check", ordersId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }

        @Test
        @DisplayName("여러 가맹점에 속한 사용자가 자신의 가맹점 주문을 check 처리할 수 있다")
        void checkOrder_Multiple_franchises_Success() throws Exception {
            // Given
            // testuserSTORE는 가맹점 4, 8, 1, 9999에 속함
            Long ordersIdFranchise4 = createTestOrderForFranchise(4);
            Long ordersIdFranchise8 = createTestOrderForFranchise(8);

            // When & Then - 가맹점 4의 주문
            mockMvc.perform(post("/api/orders/{ordersId}/check", ordersIdFranchise4)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andExpect(status().isOk());

            // When & Then - 가맹점 8의 주문
            mockMvc.perform(post("/api/orders/{ordersId}/check", ordersIdFranchise8)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andExpect(status().isOk());

            // DB 검증
            assertOrderChecked(ordersIdFranchise4, TestUser.USER_ID);
            assertOrderChecked(ordersIdFranchise8, TestUser.USER_ID);
        }
    }

    @Nested
    @DisplayName("실패 시나리오")
    class FailureScenarios {

        @Test
        @DisplayName("인증 토큰 없이 요청 시 401 Unauthorized 응답")
        void checkOrder_WithoutAuth_Unauthorized() throws Exception {
            // Given
            Long ordersId = createTestOrder();

            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", ordersId))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());

            // DB 검증 - 변경사항 없음
            assertOrderNotChecked(ordersId);
        }

        @Test
        @DisplayName("잘못된 토큰으로 요청 시 401 Unauthorized 응답")
        void checkOrder_WithInvalidToken_Unauthorized() throws Exception {
            // Given
            Long ordersId = createTestOrder();

            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", ordersId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.INVALID_TOKEN)))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());

            // DB 검증 - 변경사항 없음
            assertOrderNotChecked(ordersId);
        }

        /*@Test
        @DisplayName("권한 없는 주문 접근 시 403 Forbidden 응답")
        void checkOrder_UnauthorizedOrder_Forbidden() throws Exception {
            // Given
            // 다른 가맹점(예: 가맹점 999)의 주문 생성
            Long unauthorizedOrderId = createTestOrderForFranchise(9999);

            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", unauthorizedOrderId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isForbidden());

            // DB 검증 - 변경사항 없음
            assertOrderNotChecked(unauthorizedOrderId);
        }*/

        @Test
        @DisplayName("존재하지 않는 주문 ID로 요청 시 403 forbidden 응답")
        void checkOrder_NonExistentOrder_NotFound() throws Exception {
            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", NON_EXISTENT_ORDER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("잘못된 주문 ID 형식으로 요청 시 400 Bad Request 응답")
        void checkOrder_InvalidOrderIdFormat_BadRequest() throws Exception {
            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", "invalid-id")
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isBadRequest());
        }
    }

    @Nested
    @DisplayName("경계값 테스트")
    class BoundaryTests {

        @Test
        @DisplayName("Long.MAX_VALUE에 가까운 주문 ID 처리")
        void checkOrder_LargeOrderId_NotFound() throws Exception {
            // Given
            Long largeOrderId = Long.MAX_VALUE - 1;

            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", largeOrderId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("음수 주문 ID로 요청 시 403 Forbidden")
        void checkOrder_NegativeOrderId_NotFound() throws Exception {
            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", -1L)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("0인 주문 ID로 요청 시 403 Forbidden")
        void checkOrder_ZeroOrderId_NotFound() throws Exception {
            // When & Then
            mockMvc.perform(post("/api/orders/{ordersId}/check", 0L)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }
    }

    // ========== Helper Methods ==========

    /**
     * 테스트용 주문 생성
     */
    private Long createTestOrder() {
        return createTestOrderForFranchise(TestFranchises.VALID_FRANCHISE_ID);
    }

    /**
     * 특정 가맹점에 대한 테스트용 주문 생성
     */
    private Long createTestOrderForFranchise(Integer franchiseId) {
        String sql = "INSERT INTO orders (franchise_id, manager_id, status, order_code, created_at, updated_at) " +
                    "VALUES (?, ?, ?, ?, NOW(), NOW()) RETURNING orders_id";
        
        return jdbcTemplate.queryForObject(sql, Long.class, 
                franchiseId, 
                TestUser.USER_ID,
                "1", // 주문 상태
                "TEST-ORDER-" + System.currentTimeMillis() // 유니크한 주문 코드
        );
    }

    /**
     * 주문이 처리되지 않은 상태인지 확인
     */
    private void assertOrderNotChecked(Long ordersId) {
        String sql = "SELECT checked_by, checked_at FROM orders WHERE orders_id = ?";
        jdbcTemplate.query(sql, rs -> {
            assertNull(rs.getObject("checked_by"), "checked_by should be null");
            assertNull(rs.getObject("checked_at"), "checked_at should be null");
        }, ordersId);
    }

    /**
     * 주문이 처리된 상태인지 확인
     */
    private void assertOrderChecked(Long ordersId, Integer expectedUserId) {
        String sql = "SELECT checked_by, checked_at FROM orders WHERE orders_id = ?";
        jdbcTemplate.query(sql, rs -> {
            assertEquals(expectedUserId, rs.getObject("checked_by", Integer.class), 
                "checked_by should be " + expectedUserId);
            assertNotNull(rs.getObject("checked_at"), "checked_at should not be null");
        }, ordersId);
    }

    /**
     * 주문의 checked_at 시간 조회
     */
    private Timestamp getCheckedAt(Long ordersId) {
        String sql = "SELECT checked_at FROM orders WHERE orders_id = ?";
        return jdbcTemplate.queryForObject(sql, Timestamp.class, ordersId);
    }
}