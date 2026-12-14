package com.hanahearing.newstatistics;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * 신규 통계 전체 CRUD 시퀀스 통합테스트
 *
 * 시나리오:
 * Phase 1: 채널 생성 → 목록/상세 조회
 * Phase 2: 플랫폼 생성 (생성한 채널 사용) → 목록/상세 조회
 * Phase 3: 통계 생성 (생성한 채널+플랫폼으로 광고비 포함)
 * Phase 4: 통계 상세 조회로 데이터 검증
 * Phase 5: 채널/플랫폼/통계 수정 후 재조회 확인
 * Phase 6: 역순 삭제 (통계 → 플랫폼 → 채널) + 삭제 후 조회로 확인
 *
 * 인증: testuserSTORE / 1234
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
@DisplayName("신규 통계 전체 CRUD 시퀀스 통합테스트")
public class NewStatisticsSequenceIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private String authToken;

    private static final String TEST_USER_ID = "testuserSTORE";
    private static final String TEST_PASSWORD = "1234";
    private static final Long TEST_FRANCHISE_ID = 1L;

    @BeforeEach
    void setUp() throws Exception {
        String loginJson = """
                {"loginId": "%s", "password": "%s"}
                """.formatted(TEST_USER_ID, TEST_PASSWORD);

        MvcResult loginResult = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(loginJson))
                .andExpect(status().isOk())
                .andReturn();

        JsonNode loginNode = objectMapper.readTree(
                loginResult.getResponse().getContentAsString());
        authToken = loginNode.get("result").get("accessToken").asText();
    }

    @Test
    @DisplayName("전체 시퀀스 - 채널/플랫폼 생성 → 통계(광고비) 생성 → 수정/조회 → 역순 삭제")
    void fullCrudSequence() throws Exception {
        // ========== Phase 1: 채널 생성 ==========
        System.out.println("▶ Phase 1: 채널 생성");

        // 1-1. 채널 등록
        MvcResult channelResult = mockMvc.perform(post("/api/newStatistics/channel")
                        .header("Authorization", "Bearer " + authToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                java.util.Map.of("name", "시퀀스테스트채널"))))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        long channelId = objectMapper.readTree(
                channelResult.getResponse().getContentAsString())
                .get("result").asLong();
        assertThat(channelId).isGreaterThan(0);
        System.out.println("  생성된 채널 ID: " + channelId);

        // 1-2. 채널 목록 조회
        mockMvc.perform(get("/api/newStatistics/channel")
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result.list").isArray())
                .andExpect(jsonPath("$.result.list.length()").value(
                        org.hamcrest.Matchers.greaterThan(0)));

        // 1-3. 채널 상세 조회
        mockMvc.perform(get("/api/newStatistics/channel/{id}", channelId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result.newStatisticsChannelId")
                        .value(channelId))
                .andExpect(jsonPath("$.result.name").value("시퀀스테스트채널"));

        // ========== Phase 2: 플랫폼 생성 ==========
        System.out.println("▶ Phase 2: 플랫폼 생성 (채널 ID: " + channelId + ")");

        // 2-1. 플랫폼 등록
        MvcResult platformResult = mockMvc.perform(
                        post("/api/newStatistics/platform")
                                .header("Authorization", "Bearer " + authToken)
                                .contentType(MediaType.APPLICATION_JSON)
                                .content(objectMapper.writeValueAsString(
                                        java.util.Map.of(
                                                "newStatisticsChannelId", channelId,
                                                "name", "시퀀스테스트플랫폼"
                                        ))))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result").isNumber())
                .andReturn();

        long platformId = objectMapper.readTree(
                platformResult.getResponse().getContentAsString())
                .get("result").asLong();
        assertThat(platformId).isGreaterThan(0);
        System.out.println("  생성된 플랫폼 ID: " + platformId);

        // 2-2. 플랫폼 목록 조회 (채널 필터)
        mockMvc.perform(get("/api/newStatistics/platform")
                        .header("Authorization", "Bearer " + authToken)
                        .param("channelId", String.valueOf(channelId)))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result.list").isArray());

        // 2-3. 플랫폼 상세 조회
        mockMvc.perform(get("/api/newStatistics/platform/{id}", platformId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result.newStatisticsPlatformId")
                        .value(platformId))
                .andExpect(jsonPath("$.result.name").value("시퀀스테스트플랫폼"))
                .andExpect(jsonPath("$.result.channelName")
                        .value("시퀀스테스트채널"));

        // ========== Phase 3: 통계 생성 (광고비 포함) ==========
        System.out.println("▶ Phase 3: 통계 생성 (채널+플랫폼 광고비 포함)");

        String statisticsReqJson = """
                {
                    "franchiseId": %d,
                    "baseAt": "2026-04",
                    "labor1": 100000,
                    "labor2": 200000,
                    "rentExpense": 500000,
                    "operatingExpense": 300000,
                    "adList": [{
                        "newStatisticsChannelId": %d,
                        "subList": [{
                            "newStatisticsPlatformId": %d,
                            "price": 150000
                        }]
                    }]
                }
                """.formatted(TEST_FRANCHISE_ID, channelId, platformId);

        mockMvc.perform(post("/api/newStatistics")
                        .header("Authorization", "Bearer " + authToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(statisticsReqJson))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        // DB에서 방금 생성한 통계 ID 조회
        Long statisticsId = jdbcTemplate.queryForObject(
                "SELECT new_statistics_id FROM new_statistics"
                        + " WHERE franchise_id = ? AND base_at = ? AND deleted_at IS NULL"
                        + " ORDER BY new_statistics_id DESC LIMIT 1",
                Long.class, TEST_FRANCHISE_ID, "2026-04-01");
        assertThat(statisticsId).isNotNull();
        System.out.println("  생성된 통계 ID: " + statisticsId);

        // ========== Phase 4: 통계 상세 조회 ==========
        System.out.println("▶ Phase 4: 통계 상세 조회");

        mockMvc.perform(get("/api/newStatistics/{id}", statisticsId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"))
                .andExpect(jsonPath("$.result.newStatisticsId").value(statisticsId))
                .andExpect(jsonPath("$.result.franchiseId")
                        .value(TEST_FRANCHISE_ID))
                .andExpect(jsonPath("$.result.labor1").value(100000))
                .andExpect(jsonPath("$.result.labor2").value(200000))
                .andExpect(jsonPath("$.result.rentExpense").value(500000))
                .andExpect(jsonPath("$.result.operatingExpense")
                        .value(300000));

        // ========== Phase 5: 수정 ==========
        System.out.println("▶ Phase 5: 수정");

        // 5-1. 채널 수정
        mockMvc.perform(post("/api/newStatistics/channel/{id}", channelId)
                        .header("Authorization", "Bearer " + authToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                java.util.Map.of("name", "수정된채널"))))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        // 채널 수정 확인
        mockMvc.perform(get("/api/newStatistics/channel/{id}", channelId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.name").value("수정된채널"));

        // 5-2. 플랫폼 수정
        mockMvc.perform(post("/api/newStatistics/platform/{id}", platformId)
                        .header("Authorization", "Bearer " + authToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(
                                java.util.Map.of(
                                        "newStatisticsChannelId", channelId,
                                        "name", "수정된플랫폼"
                                ))))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        // 플랫폼 수정 확인
        mockMvc.perform(get("/api/newStatistics/platform/{id}", platformId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.name").value("수정된플랫폼"))
                .andExpect(jsonPath("$.result.channelName")
                        .value("수정된채널"));

        // 5-3. 통계 수정 (비용 변경 + 광고비 금액 변경)
        String updateStatJson = """
                {
                    "labor1": 999999,
                    "labor3": 77777,
                    "rentExpense": 888888,
                    "adList": [{
                        "newStatisticsChannelId": %d,
                        "subList": [{
                            "newStatisticsPlatformId": %d,
                            "price": 250000
                        }]
                    }]
                }
                """.formatted(channelId, platformId);

        mockMvc.perform(post("/api/newStatistics/{id}", statisticsId)
                        .header("Authorization", "Bearer " + authToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updateStatJson))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        // 통계 수정 확인
        mockMvc.perform(get("/api/newStatistics/{id}", statisticsId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.result.labor1").value(999999))
                .andExpect(jsonPath("$.result.labor3").value(77777))
                .andExpect(jsonPath("$.result.rentExpense").value(888888));

        // ========== Phase 6: 역순 삭제 ==========
        System.out.println("▶ Phase 6: 역순 삭제");

        // 6-1. 통계 삭제 (내부적으로 adSub → ad → 통계 순으로 삭제됨)
        mockMvc.perform(delete("/api/newStatistics/{id}", statisticsId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        // 통계 삭제 확인
        mockMvc.perform(get("/api/newStatistics/{id}", statisticsId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("E240001"));

        // 6-2. 플랫폼 삭제
        mockMvc.perform(delete("/api/newStatistics/platform/{id}", platformId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        // 플랫폼 삭제 확인
        mockMvc.perform(get("/api/newStatistics/platform/{id}", platformId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("E240003"));

        // 6-3. 채널 삭제
        mockMvc.perform(delete("/api/newStatistics/channel/{id}", channelId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value("0000"));

        // 채널 삭제 확인
        mockMvc.perform(get("/api/newStatistics/channel/{id}", channelId)
                        .header("Authorization", "Bearer " + authToken))
                .andDo(print())
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("E240002"));

        System.out.println("✔ 전체 시퀀스 완료");
    }
}
