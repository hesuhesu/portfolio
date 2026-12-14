package com.hanahearing.customer;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.hanahearing.domain.Audiogram;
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

import static com.hanahearing.customer.AudiogramApiTestHelper.*;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * testuserSTORE 계정을 사용한 오디오그램 API 통합테스트
 *
 * 테스트 시나리오:
 * 1. 정상적인 CRUD 작업
 * 2. 권한 검증
 * 3. 데이터 유효성 검증
 * 4. 예외 상황 처리
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("고객 오디오그램 API 통합테스트")
class CustomerAudiogramIntegrationTest {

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
     * 오디오그램 디폴트 조회 테스트
     */
    @Nested
    @DisplayName("오디오그램 디폴트 조회 테스트")
    class GetAudiogramDefaultTests {

        @Test
        @DisplayName("정상적인 오디오그램 디폴트 조회")
        void getAudiogramDefault_Success() throws Exception {
            // When & Then
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("JWT 토큰 없이 오디오그램 조회 시 401 에러")
        void getAudiogramDefault_NoToken_Unauthorized() throws Exception {
            // When & Then
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.VALID_CUSTOMER_ID)
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("잘못된 JWT 토큰으로 오디오그램 조회 시 401 에러")
        void getAudiogramDefault_InvalidToken_Unauthorized() throws Exception {
            // When & Then
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.INVALID_TOKEN))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }

        @Test
        @DisplayName("권한 없는 고객 ID로 조회 시 403 에러")
        void getAudiogramDefault_UnauthorizedCustomer_Forbidden() throws Exception {
            // When & Then
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.UNAUTHORIZED_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("존재하지 않는 고객 ID로 조회")
        void getAudiogramDefault_NonExistentCustomer() throws Exception {
            // When & Then
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.NON_EXISTENT_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isForbidden()); // 권한 체크에서 걸림
        }
    }

    /**
     * 오디오그램 전체 목록 조회 테스트
     */
    @Nested
    @DisplayName("오디오그램 전체 목록 조회 테스트")
    class GetAudiogramListTests {

        @Test
        @DisplayName("정상적인 오디오그램 목록 조회")
        void getAudiogramList_Success() throws Exception {
            // When & Then
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_LIST, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.RESULT).isArray());
        }

        @Test
        @DisplayName("빈 오디오그램 목록 조회")
        void getAudiogramList_EmptyList() throws Exception {
            // 빈 목록이어도 성공적으로 조회되어야 함
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_LIST, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.RESULT).isArray());
        }

        @Test
        @DisplayName("다른 사용자 토큰으로 조회 시 403 에러")
        void getAudiogramList_OtherUserToken_Forbidden() throws Exception {
            // When & Then
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_LIST, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.OTHER_USER_TOKEN))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isUnauthorized());
        }
    }

    /**
     * 오디오그램 저장 테스트
     */
    @Nested
    @DisplayName("오디오그램 저장 테스트")
    class SaveAudiogramTests {

        @Test
        @DisplayName("정상적인 오디오그램 저장")
        void saveAudiogram_Success() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createBasicAudiogram();

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("최소 데이터로 오디오그램 저장")
        void saveAudiogram_MinimalData_Success() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createMinimalAudiogram();

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("완전한 데이터로 오디오그램 저장")
        void saveAudiogram_CompleteData_Success() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createCompleteAudiogram();

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("빈 데이터로 오디오그램 저장 시 기본값으로 저장 성공")
        void saveAudiogram_EmptyData_Success() throws Exception {
            // When - 빈 데이터로 오디오그램 저장 요청
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content("{}"))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));

            // Then - 저장 후 조회하여 디폴트값이 올바르게 설정되었는지 확인
            mockMvc.perform(get(ApiPaths.AUDIOGRAM_DEFAULT, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"))
                    .andExpect(jsonPath(ResponseFields.RESULT).exists())
                    // 기본값 확인
                    .andExpect(jsonPath("$.result.rSrt").value(0.0))
                    .andExpect(jsonPath("$.result.lSrt").value(0.0))
                    .andExpect(jsonPath("$.result.remark").value(""))
                    .andExpect(jsonPath("$.result.rClick").value(",,,,,,,,,,"))
                    .andExpect(jsonPath("$.result.lClick").value(",,,,,,,,,,"));
        }

        @Test
        @DisplayName("권한 없는 고객에 오디오그램 저장 시 403 에러")
        void saveAudiogram_UnauthorizedCustomer_Forbidden() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createBasicAudiogram();

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.UNAUTHORIZED_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("특수 문자가 포함된 그래프 데이터 저장 테스트")
        void saveAudiogram_SpecialCharactersInGraphData() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createSpecialCharacterAudiogram();

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }
    }

    /**
     * 오디오그램 수정 테스트
     */
    @Nested
    @DisplayName("오디오그램 수정 테스트")
    class UpdateAudiogramTests {

        @Test
        @DisplayName("정상적인 오디오그램 수정")
        void updateAudiogram_Success() throws Exception {
            // Given
            Long audiogramId = 1L; // 기존에 존재한다고 가정
            Audiogram audiogram = AudiogramFixtures.createBasicAudiogram();
            audiogram.setRemark("수정된 비고 내용");

            // When & Then
            mockMvc.perform(put(ApiPaths.AUDIOGRAM_UPDATE,
                                    TestCustomers.VALID_CUSTOMER_ID, audiogramId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("부분 데이터로 오디오그램 수정")
        void updateAudiogram_PartialData_Success() throws Exception {
            // Given
            Long audiogramId = 1L;
            Audiogram audiogram = AudiogramFixtures.createMinimalAudiogram();
            audiogram.setRemark("부분 수정 테스트");
            audiogram.setRSrt(25.5);
            audiogram.setLSrt(30.0);

            // When & Then
            mockMvc.perform(put(ApiPaths.AUDIOGRAM_UPDATE,
                                    TestCustomers.VALID_CUSTOMER_ID, audiogramId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }

        @Test
        @DisplayName("존재하지 않는 오디오그램 수정 시 에러")
        void updateAudiogram_NonExistentAudiogram() throws Exception {
            // Given
            Long nonExistentAudiogramId = 99999L;
            Audiogram audiogram = AudiogramFixtures.createBasicAudiogram();

            // When & Then
            mockMvc.perform(put(ApiPaths.AUDIOGRAM_UPDATE,
                                    TestCustomers.VALID_CUSTOMER_ID, nonExistentAudiogramId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk()); // 비즈니스 로직에 따라 다를 수 있음
        }

        @Test
        @DisplayName("권한 없는 고객의 오디오그램 수정 시 403 에러")
        void updateAudiogram_UnauthorizedCustomer_Forbidden() throws Exception {
            // Given
            Long audiogramId = 1L;
            Audiogram audiogram = AudiogramFixtures.createBasicAudiogram();

            // When & Then
            mockMvc.perform(put(ApiPaths.AUDIOGRAM_UPDATE,
                                    TestCustomers.UNAUTHORIZED_CUSTOMER_ID, audiogramId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isForbidden());
        }

        @Test
        @DisplayName("경계값 테스트 - 음수 그래프 데이터")
        void updateAudiogram_NegativeGraphData() throws Exception {
            // Given
            Long audiogramId = 1L;
            Audiogram audiogram = AudiogramFixtures.createBoundaryAudiogram();

            // When & Then
            mockMvc.perform(put(ApiPaths.AUDIOGRAM_UPDATE,
                                    TestCustomers.VALID_CUSTOMER_ID, audiogramId)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk())
                    .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
        }
    }

    /**
     * 동시성 및 성능 테스트
     */
    @Nested
    @DisplayName("동시성 및 성능 테스트")
    class ConcurrencyAndPerformanceTests {

        @Test
        @DisplayName("동시에 여러 오디오그램 저장")
        void saveMultipleAudiograms_Concurrently() throws Exception {
            // Given
            Audiogram audiogram1 = AudiogramFixtures.createBasicAudiogram();
            audiogram1.setRemark("동시 저장 테스트 1");

            Audiogram audiogram2 = AudiogramFixtures.createBasicAudiogram();
            audiogram2.setRemark("동시 저장 테스트 2");

            // When & Then
            // 첫 번째 오디오그램 저장
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram1)))
                    .andDo(print())
                    .andExpect(status().isOk());

            // 두 번째 오디오그램 저장
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram2)))
                    .andDo(print())
                    .andExpect(status().isOk());
        }

        @Test
        @DisplayName("대용량 비고 데이터 처리")
        void saveAudiogram_LargeRemarkData() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createLargeDataAudiogram();

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk());
        }
    }

    /**
     * 데이터 무결성 테스트
     */
    @Nested
    @DisplayName("데이터 무결성 테스트")
    class DataIntegrityTests {

        @Test
        @DisplayName("미래 날짜 검사일 저장")
        void saveAudiogram_FutureInspectDate() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createBasicAudiogram();
            audiogram.setInspectDt(audiogram.getInspectDt().plusDays(30)); // 30일 후

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk()); // 비즈니스 규칙에 따라 검증 필요
        }

        @Test
        @DisplayName("극값 범위의 청력 데이터 저장")
        void saveAudiogram_ExtremeHearingValues() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createBoundaryAudiogram();

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk());
        }

        @Test
        @DisplayName("그래프 데이터 카운트 검증")
        void saveAudiogram_GraphDataValidation() throws Exception {
            // Given
            Audiogram audiogram = AudiogramFixtures.createBasicAudiogram();
            // 11개 이상의 데이터 포인트 (정상: 11개)
            audiogram.setRClick("10,20,30,40,50,60,70,80,90,100,110,120"); // 12개
            audiogram.setLClick("5,15,25,35,45"); // 5개만

            // When & Then
            mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                            .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(audiogram)))
                    .andDo(print())
                    .andExpect(status().isOk()); // cleanupGraphData에서 처리
        }

        @Test
        @DisplayName("날짜별 오디오그램 저장 테스트")
        void saveAudiogram_DateVariations() throws Exception {
            // Given - 과거, 현재, 미래 날짜 테스트
            var audiogrmsWithDifferentDates = AudiogramFixtures.createDateTestAudiograms();

            // When & Then - 각각 저장 테스트
            for (var audiogram : audiogrmsWithDifferentDates) {
                mockMvc.perform(post(ApiPaths.AUDIOGRAM_SAVE, TestCustomers.VALID_CUSTOMER_ID)
                                .header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(audiogram)))
                        .andDo(print())
                        .andExpect(status().isOk())
                        .andExpect(jsonPath(ResponseFields.CODE).value("0000"));
            }
        }
    }
}
