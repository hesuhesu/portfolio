package com.hanahearing.customer.callai;

import static com.hanahearing.customer.AudiogramApiTestHelper.Headers;
import static com.hanahearing.customer.AudiogramApiTestHelper.ResponseFields;
import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.setup.SecurityMockMvcConfigurers.springSecurity;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.service.callai.CallAiClassificationClient;
import com.hanahearing.consultation.service.ConsultationTranscriptRefineService;
import com.hanahearing.testsupport.IntegrationTestAuthSupport;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureWebMvc;
import org.springframework.core.env.Environment;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.context.jdbc.Sql;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.WebApplicationContext;

/**
 * callManager 업로드 API → GPT 분류(모킹) → pending 목록까지 API만으로 검증한다.
 *
 * <p>로컬/테스트 DB에 {@link #TEST_FRANCHISE_ID} 가 존재해야 하며, 로그인 JWT의 franchiseIds에 포함되어야 한다.
 * 업로드 API는 franchiseId를 받지 않으므로, {@code call-ai/callmanager-upload-franchise-tel.sql} 로
 * {@link #TEST_CALLEE} 가 {@code franchise_tel} 과 맞도록 맞춘다.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Sql(scripts = "/call-ai/callmanager-upload-franchise-tel.sql",
		executionPhase = Sql.ExecutionPhase.BEFORE_TEST_METHOD)
@AutoConfigureWebMvc
@ActiveProfiles("test")
@org.springframework.test.context.TestPropertySource(
		properties = {
			"server.servlet.context-path=",
		})
@DisplayName("통화 AI: 녹음/전사 업로드 API → pending 목록 통합")
class CallAiRecordingToPendingIntegrationTest {

	// region 테스트용 설정 — DB·JWT에 맞게 조정
	/** 로그인 JWT의 franchiseIds 및 DB franchise 에 존재하는 가맹점 ID */
	private static final long TEST_FRANCHISE_ID = 2L;

	/** 통화 식별용 가짜 DBID 접두사 (유일성 보장) */
	private static final String DBID_PREFIX = "caflow-it-";

	/** 업로드 multipart `caller` — 발신번호 */
	private static final String TEST_CALLER = "01022334455";

	/** 업로드 multipart `callee` — 수신번호 */
	private static final String TEST_CALLEE = "0232889305";
	// endregion

	private static final String API_CALLMANAGER = "/api/callmanager/recordings";
	private static final String API_PENDING = "/api/customer/call-ai/pending";

	@TempDir
	static java.nio.file.Path sharedUploadRoot;

	@DynamicPropertySource
	static void registerFileUploadPath(DynamicPropertyRegistry registry) {
		String path = sharedUploadRoot.toAbsolutePath().toString().replace('\\', '/');
		registry.add("file.uploadPath", () -> path);
	}

	@MockBean
	private CallAiClassificationClient callAiClassificationClient;

	@MockBean
	private ConsultationTranscriptRefineService consultationTranscriptRefineService;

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
		stubChatbotOk();
		when(consultationTranscriptRefineService.refineCallAiTranscript(any(String.class)))
				.thenAnswer(invocation -> invocation.getArgument(0));
	}

	private void stubChatbotOk() {
		when(callAiClassificationClient.classify(any())).thenAnswer(
				invocation -> ChatbotResponse.builder()
						.requestId(null)
						.isReservation(0)
						.isConsultation(1)
						.reason("integration-test-stub")
						.model("stub-model")
						.promptVersion("stub-v1")
						.reservationDraft(null)
						.consultationDraft(null)
						.build());
	}

	@Test
	@DisplayName("POST audio·transcript 업로드 후 GET pending 에 동일 dbid 가 포함된다")
	void uploadRecordingBundle_thenPendingListContainsRequest() throws Exception {
		uploadBundleAndAssertPendingListed(TEST_CALLER, TEST_CALLEE);
	}

	@Nested
	@DisplayName("아웃바운드 (가맹점 발신)")
	class OutboundUpload {

		@Test
		@DisplayName("caller=가맹점 회선, callee=고객 번호로 업로드 후 pending 에 포함된다")
		void uploadRecordingBundle_outbound_thenPendingListContainsRequest() throws Exception {
			uploadBundleAndAssertPendingListed(TEST_CALLEE, TEST_CALLER);
		}
	}

	private void uploadBundleAndAssertPendingListed(String caller, String callee) throws Exception {
		String dbid = DBID_PREFIX + UUID.randomUUID().toString().replace("-", "");
		byte[] audioBytes = readClasspathBytes("call-ai/sample-audio.mp3");
		byte[] transcriptBytes = readClasspathBytes("call-ai/sample-transcript.txt");

		MockMultipartFile audioPart =
				new MockMultipartFile("file", "sample-audio.mp3", "audio/mpeg", audioBytes);
		MockMultipartFile transcriptPart =
				new MockMultipartFile("file", "sample-transcript.txt", "text/plain", transcriptBytes);

		mockMvc.perform(
						multipart(API_CALLMANAGER + "/audio")
								.file(audioPart)
								.param("dbid", dbid)
								.param("callId", "call_" + dbid)
								.param("recordId", "1")
								.param("caller", caller)
								.param("callee", callee))
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value("0000"))
				.andExpect(jsonPath("$.result.requestId").exists());

		mockMvc.perform(
						multipart(API_CALLMANAGER + "/transcript")
								.file(transcriptPart)
								.param("dbid", dbid)
								.param("callId", "call_" + dbid)
								.param("recordId", "1")
								.param("caller", caller)
								.param("callee", callee))
				.andExpect(status().isOk())
				.andExpect(jsonPath(ResponseFields.CODE).value("0000"));

		verify(callAiClassificationClient, times(1)).classify(any());

		MvcResult pendingResult =
				mockMvc.perform(
								get(API_PENDING)
										.header(Headers.AUTHORIZATION, Headers.createAuthHeader(accessToken))
										.contentType(MediaType.APPLICATION_JSON))
						.andExpect(status().isOk())
						.andExpect(jsonPath(ResponseFields.CODE).value("0000"))
						.andExpect(jsonPath("$.result").isArray())
						.andReturn();

		assertPendingListContainsDbid(pendingResult, dbid);
	}

	private static byte[] readClasspathBytes(String classpath) throws Exception {
		ClassPathResource resource = new ClassPathResource(classpath);
		try (InputStream in = resource.getInputStream()) {
			return in.readAllBytes();
		}
	}

	private void assertPendingListContainsDbid(MvcResult pendingResult, String expectedDbid)
			throws Exception {
		byte[] body = pendingResult.getResponse().getContentAsByteArray();
		JsonNode root = objectMapper.readTree(new String(body, StandardCharsets.UTF_8));
		JsonNode arr = root.get("result");
		assertThat(arr).isNotNull();
		assertThat(arr.isArray()).isTrue();
		boolean found = false;
		for (JsonNode item : arr) {
			if (item.hasNonNull("dbid") && expectedDbid.equals(item.get("dbid").asText())) {
				found = true;
				assertThat(item.get("franchiseId").asLong()).isEqualTo(TEST_FRANCHISE_ID);
				break;
			}
		}
		assertThat(found)
				.as("pending 목록에 방금 업로드한 dbid(%s)가 있어야 함", expectedDbid)
				.isTrue();
	}
}
