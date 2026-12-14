package com.hanahearing.customer.callai;

import static com.hanahearing.customer.AudiogramApiTestHelper.Headers;
import static com.hanahearing.customer.AudiogramApiTestHelper.ResponseFields;
import static com.hanahearing.customer.AudiogramApiTestHelper.TestTokens;
import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import java.util.Arrays;
import java.util.Set;
import java.util.stream.Collectors;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Assumptions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

/**
 * 통화 AI pending API 통합 테스트 (가맹점 필터·상세 접근)
 *
 * <p>로컬 DB에 맞게 아래 상수를 채운 뒤 실행한다. 액세스 토큰은 {@link IntegrationTestAuthSupport} 로
 * 로그인 API에서 받아온다.
 *
 * <ul>
 *   <li>{@link #REQUEST_ID_MY_FRANCHISE} — 본인 JWT의 franchiseIds에 속한 pending 행의
 *       {@code call_ai_classification_request_id}. 상세 200 테스트용 (0이면 해당 테스트 스킵)</li>
 *   <li>{@link #REQUEST_ID_OTHER_FRANCHISE} — 다른 가맹점 소속 pending의 request_id.
 *       상세에서 E000004(데이터 없음) 검증용 (0이면 스킵)</li>
 *   <li>{@link #EXPECTED_FRANCHISE_IDS_IN_JWT} — JWT에 들어 있는 franchiseIds와 동일한 쉼표 구분 목록.
 *       목록 응답의 모든 {@code franchiseId}가 이 집합에 포함되는지 검증 (비우면 스킵)</li>
 * </ul>
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("통화 AI pending API 통합테스트")
class CustomerCallAiPendingIntegrationTest {

	// region 테스트용 설정 — 여기만 채우면 됨
	/** 본인 가맹 pending 상세 조회 성공 검증용 requestId (없으면 0) */
	private static final long REQUEST_ID_MY_FRANCHISE = 0L;

	/** 타 가맹 pending 상세 시 데이터 없음(E000004) 검증용 requestId (없으면 0) */
	private static final long REQUEST_ID_OTHER_FRANCHISE = 0L;

	/**
	 * JWT claims 의 franchiseIds 와 동일한 목록 (예: "4,8,9999"). 비우면 목록 franchiseId
	 * 전부-포함 검증 생략
	 */
	private static final String EXPECTED_FRANCHISE_IDS_IN_JWT = "";
	// endregion

	private static final String BASE = "/api/customer";

	@Autowired
	private WebApplicationContext context;

	@Autowired
	private Environment environment;

	private MockMvc mockMvc;
	private ObjectMapper objectMapper;
	private String accessToken;

	@BeforeEach
	void setUp() throws Exception {
		mockMvc = MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();
		objectMapper = new ObjectMapper();
		accessToken =
				IntegrationTestAuthSupport.getTestuserStoreAccessToken(
						mockMvc, IntegrationTestAuthSupport.contextPathFromEnvironment(environment));
	}

	private String authHeaderValue() {
		return Headers.createAuthHeader(accessToken);
	}

	@Test
	@DisplayName("GET call-ai/pending — 인증 없으면 401")
	void getPendingList_unauthorized() throws Exception {
		mockMvc.perform(get(BASE + "/call-ai/pending").contentType(MediaType.APPLICATION_JSON))
				.andExpect(status().isUnauthorized());
	}

	@Test
	@DisplayName("GET call-ai/pending — 잘못된 토큰이면 401")
	void getPendingList_invalidToken() throws Exception {
		mockMvc.perform(
						get(BASE + "/call-ai/pending")
								.header(Headers.AUTHORIZATION, Headers.createAuthHeader(TestTokens.INVALID_TOKEN))
								.contentType(MediaType.APPLICATION_JSON))
				.andExpect(status().isUnauthorized());
	}

	@Test
	@DisplayName("GET call-ai/pending — 200·0000, result 배열")
	void getPendingList_ok() throws Exception {
		mockMvc.perform(
						get(BASE + "/call-ai/pending")
								.header(Headers.AUTHORIZATION, authHeaderValue())
								.contentType(MediaType.APPLICATION_JSON))
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value("0000"))
				.andExpect(jsonPath("$.result").isArray());
	}

	@Test
	@DisplayName("GET call-ai/pending — 응답의 franchiseId가 JWT 가맹 집합에만 포함(EXPECTED_FRANCHISE_IDS_IN_JWT 설정 시)")
	void getPendingList_franchiseIdsMatchJwtWhenConfigured() throws Exception {
		Assumptions.assumeFalse(
				EXPECTED_FRANCHISE_IDS_IN_JWT == null || EXPECTED_FRANCHISE_IDS_IN_JWT.isBlank(),
				"EXPECTED_FRANCHISE_IDS_IN_JWT 미설정 — 스킵");

		Set<Integer> allowed =
				Arrays.stream(EXPECTED_FRANCHISE_IDS_IN_JWT.split(","))
						.map(String::trim)
						.filter(s -> !s.isEmpty())
						.map(Integer::parseInt)
						.collect(Collectors.toSet());

		MvcResult result =
				mockMvc.perform(
								get(BASE + "/call-ai/pending")
										.header(Headers.AUTHORIZATION, authHeaderValue())
										.contentType(MediaType.APPLICATION_JSON))
						.andExpect(status().isOk())
						.andExpect(jsonPath(ResponseFields.CODE).value("0000"))
						.andReturn();

		JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
		JsonNode arr = root.get("result");
		assertThat(arr).isNotNull();
		assertThat(arr.isArray()).isTrue();
		for (JsonNode item : arr) {
			if (item.hasNonNull("franchiseId")) {
				int fid = item.get("franchiseId").asInt();
				assertThat(allowed).as("목록의 franchiseId는 JWT franchiseIds에 포함되어야 함").contains(fid);
			}
		}
	}

	@Test
	@DisplayName("GET call-ai/pending/{id} — 본인 가맹 요청이면 200 (REQUEST_ID_MY_FRANCHISE 설정 시)")
	void getPendingDetail_ok_whenMyFranchiseRequestConfigured() throws Exception {
		Assumptions.assumeTrue(REQUEST_ID_MY_FRANCHISE > 0L, "REQUEST_ID_MY_FRANCHISE 미설정 — 스킵");

		mockMvc.perform(
						get(BASE + "/call-ai/pending/" + REQUEST_ID_MY_FRANCHISE)
								.header(Headers.AUTHORIZATION, authHeaderValue())
								.contentType(MediaType.APPLICATION_JSON))
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value("0000"))
				.andExpect(jsonPath("$.result.requestId").value(REQUEST_ID_MY_FRANCHISE));
	}

	@Test
	@DisplayName("GET call-ai/pending/{id} — 타 가맹 요청이면 E000004 (REQUEST_ID_OTHER_FRANCHISE 설정 시)")
	void getPendingDetail_notFound_whenOtherFranchiseRequestConfigured() throws Exception {
		Assumptions.assumeTrue(REQUEST_ID_OTHER_FRANCHISE > 0L, "REQUEST_ID_OTHER_FRANCHISE 미설정 — 스킵");

		mockMvc.perform(
						get(BASE + "/call-ai/pending/" + REQUEST_ID_OTHER_FRANCHISE)
								.header(Headers.AUTHORIZATION, authHeaderValue())
								.contentType(MediaType.APPLICATION_JSON))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E000004"));
	}
}
