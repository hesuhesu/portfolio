package com.hanahearing.customer.servicejourney;

import static com.hanahearing.customer.AudiogramApiTestHelper.Headers;
import static com.hanahearing.customer.AudiogramApiTestHelper.TestCustomers;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

/**
 * 서비스 여정 API 최소 통합 검증 — 권한·조회·잘못된 첨부 요청
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@AutoConfigureWebMvc
@ActiveProfiles("local")
@Transactional
@DisplayName("서비스 여정 API 통합테스트")
@Slf4j
class ServiceJourneyApiIntegrationTest {

	private static final String BASE = "/api/customer";
	private static final Long PERF_CUSTOMER_ID = 52721L;
	private static final int PERF_STEP_NO = 11;
	private static final long PERF_TEMPLATE_ITEM_ID = 197L;
	
	@Autowired
	private WebApplicationContext context;

	@Autowired
	private Environment environment;

	private MockMvc mockMvc;
	private String accessToken;

	@BeforeEach
	void setUp() throws Exception {
		mockMvc = MockMvcBuilders.webAppContextSetup(context).apply(springSecurity()).build();
		accessToken =
				IntegrationTestAuthSupport.getTestuserStoreAccessToken(
						mockMvc, IntegrationTestAuthSupport.contextPathFromEnvironment(environment));
	}

	private String authHeaderValue() {
		return Headers.createAuthHeader(accessToken);
	}

	@Test
	@DisplayName("GET service-journey — 인증 없으면 401")
	void getServiceJourney_unauthorized() throws Exception {
		mockMvc.perform(
						get(BASE + "/" + TestCustomers.VALID_CUSTOMER_ID + "/service-journey")
								.contentType(MediaType.APPLICATION_JSON))
				.andExpect(status().isUnauthorized());
	}

	@Test
	@DisplayName("GET service-journey — 정상 200·0000")
	void getServiceJourney_ok() throws Exception {
		mockMvc.perform(
						get(BASE + "/" + TestCustomers.VALID_CUSTOMER_ID + "/service-journey")
								.header(Headers.AUTHORIZATION, authHeaderValue())
								.contentType(MediaType.APPLICATION_JSON))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("POST 첨부 — 존재하지 않는 templateItemId 는 400")
	void postAttachment_invalidTemplate_badRequest() throws Exception {
		MockMultipartFile file =
				new MockMultipartFile("file", "t.txt", MediaType.TEXT_PLAIN_VALUE, "x".getBytes());
		mockMvc.perform(
						multipart(
										BASE
												+ "/"
												+ TestCustomers.VALID_CUSTOMER_ID
												+ "/service-journey/steps/1/attachments")
								.file(file)
								.param("templateItemId", "999999999999")
								.header(Headers.AUTHORIZATION, authHeaderValue()))
				.andExpect(status().isBadRequest());
	}

	@Test
	@DisplayName("POST 첨부(52721/step11/template197) — 더미 바이트 파일 업로드 성능 측정")
	void postAttachment_perfScenario_ok() throws Exception {
		// 지연 구간 분석용: 프론트 재현값(customerId/stepNo/templateItemId) 그대로 호출
		MockMultipartFile file =
				new MockMultipartFile(
						"file",
						"perf-bytes.txt",
						MediaType.TEXT_PLAIN_VALUE,
						"performance probe bytes".getBytes());
		long startedAt = System.nanoTime();
		mockMvc.perform(
						multipart(
										BASE
												+ "/"
												+ PERF_CUSTOMER_ID
												+ "/service-journey/steps/"
												+ PERF_STEP_NO
												+ "/attachments")
								.file(file)
								.param("templateItemId", String.valueOf(PERF_TEMPLATE_ITEM_ID))
								.header(Headers.AUTHORIZATION, authHeaderValue()))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
		long elapsedMs = (System.nanoTime() - startedAt) / 1_000_000;
		log.info(
				"[test-perf][attachment] customerId={} stepNo={} templateItemId={} elapsedMs={}",
				PERF_CUSTOMER_ID,
				PERF_STEP_NO,
				PERF_TEMPLATE_ITEM_ID,
				elapsedMs);
	}

	@Test
	@DisplayName("PUT service-journey/focus — experienceId·saleId 모두 null이면 200")
	void putServiceJourneyFocus_bothNull_ok() throws Exception {
		mockMvc.perform(
						put(BASE + "/" + TestCustomers.VALID_CUSTOMER_ID + "/service-journey/focus")
								.header(Headers.AUTHORIZATION, authHeaderValue())
								.contentType(MediaType.APPLICATION_JSON)
								.content("{\"experienceId\":null,\"saleId\":null}"))
				.andExpect(status().isOk())
				.andExpect(jsonPath("$.code").value("0000"));
	}

	@Test
	@DisplayName("PUT service-journey/focus — experience 없이 미소유 sale이면 400(E000006)")
	void putServiceJourneyFocus_saleWithoutExperience_notOwned() throws Exception {
		mockMvc.perform(
						put(BASE + "/" + TestCustomers.VALID_CUSTOMER_ID + "/service-journey/focus")
								.header(Headers.AUTHORIZATION, authHeaderValue())
								.contentType(MediaType.APPLICATION_JSON)
								.content("{\"experienceId\":null,\"saleId\":999999999}"))
				.andExpect(status().isBadRequest())
				.andExpect(jsonPath("$.code").value("E000006"));
	}

}
