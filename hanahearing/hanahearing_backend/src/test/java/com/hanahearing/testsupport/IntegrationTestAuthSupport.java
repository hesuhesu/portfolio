package com.hanahearing.testsupport;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.customer.AudiogramApiTestHelper.Headers;
import com.hanahearing.customer.AudiogramApiTestHelper.TestUser;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.core.env.Environment;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import org.springframework.web.context.WebApplicationContext;

/**
 * 통합 테스트에서 testuserSTORE 로그인 API로 액세스 토큰을 얻어 공유한다.
 * JVM(테스트 실행)당 최초 1회만 HTTP 로그인하고 이후에는 캐시를 재사용한다.
 */
public final class IntegrationTestAuthSupport {

	private static final Object LOCK = new Object();
	private static volatile String cachedAccessToken;

	private static final ObjectMapper MAPPER = new ObjectMapper();

	private IntegrationTestAuthSupport() {}

	/** {@code server.servlet.context-path} (예: {@code /hanahearing/}) 를 MockMvc 요청에 맞게 정규화한다. */
	public static String contextPathFromEnvironment(Environment environment) {
		return normalizeServletContextPath(
				environment.getProperty("server.servlet.context-path", ""));
	}

	/**
	 * MockMvc 요청용 servlet context-path.
	 * {@code Environment}에 없으면 {@link WebApplicationContext#getServletContext()}에서 읽는다.
	 */
	public static String resolveServletContextPath(
			Environment environment, WebApplicationContext webApplicationContext) {
		String fromEnv = contextPathFromEnvironment(environment);
		if (!fromEnv.isEmpty()) {
			return fromEnv;
		}
		if (webApplicationContext != null && webApplicationContext.getServletContext() != null) {
			return normalizeServletContextPath(
					webApplicationContext.getServletContext().getContextPath());
		}
		return "";
	}

	/** MockMvc perform 시 context-path가 필요할 때 URL 앞에 붙인다. */
	public static String apiPath(String servletContextPath, String path) {
		String normalized = normalizeServletContextPath(servletContextPath);
		String relative = path.startsWith("/") ? path : "/" + path;
		return normalized.isEmpty() ? relative : normalized + relative;
	}

	/** MockMvc perform 시 context-path가 필요할 때 빌더에 부착한다. (legacy — {@link #apiPath} 권장) */
	public static MockHttpServletRequestBuilder withServletContextPath(
			MockHttpServletRequestBuilder builder, String servletContextPath) {
		String normalized = normalizeServletContextPath(servletContextPath);
		if (normalized.isEmpty()) {
			return builder;
		}
		return builder.contextPath(normalized);
	}

	/**
	 * 앞뒤 슬래시 정리. 빈 문자열이면 컨텍스트 없음.
	 */
	public static String normalizeServletContextPath(String raw) {
		if (raw == null || raw.isBlank()) {
			return "";
		}
		String t = raw.trim();
		while (t.endsWith("/")) {
			t = t.substring(0, t.length() - 1);
		}
		if (t.isEmpty()) {
			return "";
		}
		if (!t.startsWith("/")) {
			t = "/" + t;
		}
		return t;
	}

	/**
	 * 로그인 API로 액세스 토큰을 얻는다. 동일 JVM에서는 캐시된 토큰을 반환한다.
	 *
	 * @param servletContextPath {@link #normalizeServletContextPath(String)} 결과(빈 문자열 또는 {@code /hanahearing} 등)
	 */
	public static String getTestuserStoreAccessToken(MockMvc mockMvc, String servletContextPath)
			throws Exception {
		if (cachedAccessToken != null) {
			return cachedAccessToken;
		}
		synchronized (LOCK) {
			if (cachedAccessToken != null) {
				return cachedAccessToken;
			}
			String token = loginWithMockMvc(mockMvc, servletContextPath);
			cachedAccessToken = token;
			return token;
		}
	}

	/** {@link #resolveServletContextPath(Environment, WebApplicationContext)} 결과로 로그인한다. */
	public static String getTestuserStoreAccessToken(
			MockMvc mockMvc, Environment environment, WebApplicationContext webApplicationContext)
			throws Exception {
		return getTestuserStoreAccessToken(
				mockMvc, resolveServletContextPath(environment, webApplicationContext));
	}

	/**
	 * MockMvc 없이 원격 서버에 로그인한다(예: PerfProbe). 캐시는 {@link #getTestuserStoreAccessToken(MockMvc, String)} 과 공유한다.
	 */
	public static String getTestuserStoreAccessTokenHttp(URI loginUri) throws Exception {
		if (cachedAccessToken != null) {
			return cachedAccessToken;
		}
		synchronized (LOCK) {
			if (cachedAccessToken != null) {
				return cachedAccessToken;
			}
			String body = MAPPER.writeValueAsString(loginJsonBody());
			HttpClient client =
					HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(15)).build();
			HttpRequest request =
					HttpRequest.newBuilder(loginUri)
							.timeout(Duration.ofSeconds(30))
							.header("Content-Type", MediaType.APPLICATION_JSON_VALUE)
							.POST(HttpRequest.BodyPublishers.ofString(body))
							.build();
			HttpResponse<String> response =
					client.send(request, HttpResponse.BodyHandlers.ofString(StandardCharsets.UTF_8));
			if (response.statusCode() != 200) {
				throw new IllegalStateException(
						"로그인 실패 HTTP " + response.statusCode() + ": " + response.body());
			}
			String token = parseAccessToken(response.body());
			cachedAccessToken = token;
			return token;
		}
	}

	/** {@link Headers#createAuthHeader(String)} 로 쓸 Bearer 값 전체. */
	public static String authorizationHeader(MockMvc mockMvc, String servletContextPath) throws Exception {
		return Headers.createAuthHeader(getTestuserStoreAccessToken(mockMvc, servletContextPath));
	}

	private static Map<String, String> loginJsonBody() {
		Map<String, String> m = new LinkedHashMap<>();
		m.put("loginId", TestUser.LOGIN_ID);
		m.put("password", TestUser.INTEGRATION_TEST_PASSWORD);
		return m;
	}

	private static String loginWithMockMvc(MockMvc mockMvc, String servletContextPath) throws Exception {
		String json = MAPPER.writeValueAsString(loginJsonBody());
		String loginPath = apiPath(servletContextPath, "/api/auth/login");
		MvcResult result = mockMvc.perform(
						post(loginPath).contentType(MediaType.APPLICATION_JSON).content(json))
				.andExpect(status().isOk())
				.andReturn();
		return parseAccessToken(result.getResponse().getContentAsString(StandardCharsets.UTF_8));
	}

	private static String parseAccessToken(String responseJson) throws Exception {
		JsonNode root = MAPPER.readTree(responseJson);
		JsonNode token = root.path("result").path("accessToken");
		if (token.isMissingNode() || token.asText().isBlank()) {
			throw new IllegalStateException("로그인 응답에 result.accessToken 이 없음: " + responseJson);
		}
		return token.asText();
	}
}
