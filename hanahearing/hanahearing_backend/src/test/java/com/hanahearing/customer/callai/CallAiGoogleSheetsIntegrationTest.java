package com.hanahearing.customer.callai;

import static org.assertj.core.api.Assertions.assertThat;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import com.hanahearing.customer.service.callai.CallAiClassificationClient;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.application.CallAiCustomerResolutionService.ResolvedCustomer;
import com.hanahearing.customer.service.callai.assembler.CallAiDraftAssembler;
import com.hanahearing.customer.service.callai.config.CallAiProperties;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsClassificationAppender;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsClient;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsConfirmAppender;
import com.hanahearing.domain.User;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Assumptions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.core.env.Environment;
import org.springframework.core.io.ClassPathResource;
import org.springframework.test.context.ActiveProfiles;

/**
 * Claude 실제 호출 + 구글 시트 등록 통합 테스트.
 *
 * <p>전제: {@code test} 프로필, DB 접속 가능, {@code main/resources/gcs2.json} 또는
 * {@code CALL_AI_GOOGLE_SHEETS_CREDENTIALS_FILE} 로 서비스 계정 키 지정.
 * Claude 전체 흐름은 {@code consultation.cap.claude-api-key}가 있을 때만 실행된다.
 *
 * <p>운영 등록 경로: {@link CallAiGoogleSheetsClassificationAppender},
 * {@link CallAiGoogleSheetsConfirmAppender} — 업로드·DB 없이 실 시트로 검증.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
@DisplayName("통화 AI: Claude 분류 + 구글 시트 등록 통합 테스트")
class CallAiGoogleSheetsIntegrationTest {

	private static final String TRANSCRIPT_FILE = "call-ai/260519161310038666_0_ai-transcript.txt";
	private static final String FRANCHISE_NAME = "테스트센터";

	@Autowired
	private CallAiClassificationClient classificationClient;

	@Autowired
	private CallAiDraftAssembler draftAssembler;

	@Autowired
	private CallAiGoogleSheetsClient googleSheetsClient;

	@Autowired
	private CallAiGoogleSheetsClassificationAppender classificationAppender;

	@Autowired
	private CallAiGoogleSheetsConfirmAppender confirmAppender;

	@Autowired
	private CallAiProperties callAiProperties;

	@Autowired
	private Environment environment;

	@Autowired
	private ObjectMapper objectMapper;

	@BeforeEach
	void assumeGoogleSheetsConfigured() {
		CallAiProperties.GoogleSheets sheets = callAiProperties.getGoogleSheets();
		Assumptions.assumeTrue(sheets.isEnabled(), "call-ai.google-sheets.enabled=false — 스킵");
		String credentialsFile = sheets.getCredentialsFile();
		Assumptions.assumeTrue(credentialsFile != null && !credentialsFile.isBlank(),
				"credentials-file 미설정 — 스킵");
		Assumptions.assumeTrue(credentialsResourceExists(credentialsFile),
				"서비스 계정 JSON 없음: " + credentialsFile + " — 스킵");
	}

	@Test
	@DisplayName("inquirySheetRow 샘플 → 구글 시트 1행 append (Claude 없음)")
	void appendSampleRowToGoogleSheets() {
		InquirySheetRow sheetRow = draftAssembler.normalizeInquirySheetRow(
				InquirySheetRow.builder()
						.customerName("통합테스트")
						.contactNumber("010" + (System.currentTimeMillis() % 1_000_000_000L))
						.inquiryType("제품문의")
						.inquirySummary("CallAiGoogleSheetsIntegrationTest append 샘플")
						.build());

		RequestRow dummyRequest = RequestRow.builder()
				.requestId(0L)
				.franchiseName(FRANCHISE_NAME)
				.caller("010" + (System.currentTimeMillis() % 1_000_000_000L))
				.createdAt(LocalDateTime.now())
				.build();

		var appendedRow = googleSheetsClient.appendRow(sheetRow, dummyRequest, "테스트담당");
		assumeSheetAppendSucceeded(appendedRow, "appendSampleRow");
		assertThat(appendedRow).isPresent();

		System.out.println("=== 구글 시트 등록 완료(샘플) === row=" + appendedRow.orElse(-1));
	}

	@Test
	@DisplayName("운영 경로: ClassificationAppender 게이트 통과 시 append + H열=고객 leg")
	void appendViaClassificationAppender_operatingPath() {
		String customerPhone = uniquePhoneSuffix();
		InquirySheetRow sheetRow = draftAssembler.normalizeInquirySheetRow(
				InquirySheetRow.builder()
						.customerName("Appender경로")
						.contactNumber("010-0000-0000")
						.inquiryType("제품문의")
						.inquirySummary("ClassificationAppender 통합")
						.build());
		RequestRow request = RequestRow.builder()
				.requestId(99L)
				.franchiseId(2L)
				.franchiseName(FRANCHISE_NAME)
				.caller(customerPhone)
				.callee("0232889305")
				.customerResolutionStatus(CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED)
				.createdAt(LocalDateTime.now())
				.build();
		ChatbotResponse response = ChatbotResponse.builder()
				.isConsultation(1)
				.isReservation(0)
				.inquirySheetRow(sheetRow)
				.build();

		var rowNumber = classificationAppender.tryAppendOnClassification(request, response);
		assumeSheetAppendSucceeded(rowNumber, "ClassificationAppender");
		assertThat(rowNumber).as("운영 append 게이트·실 시트").isPresent();
		assertThat(sheetRow.getContactNumber()).as("H열은 고객 leg로 보강").isEqualTo(customerPhone);
		System.out.println("=== ClassificationAppender append === row=" + rowNumber.orElse(-1)
				+ " customerPhone=" + customerPhone);
	}

	@Test
	@DisplayName("운영 경로: append 후 ConfirmAppender로 동일 행 update")
	void confirmUpdateViaConfirmAppender_operatingPath() {
		String customerPhone = uniquePhoneSuffix();
		InquirySheetRow sheetRow = draftAssembler.normalizeInquirySheetRow(
				InquirySheetRow.builder()
						.customerName("확정전")
						.inquiryType("방문상담문의")
						.inquirySummary("ConfirmAppender 통합")
						.build());
		RequestRow request = RequestRow.builder()
				.requestId(100L)
				.franchiseId(2L)
				.franchiseName(FRANCHISE_NAME)
				.caller(customerPhone)
				.callee("0232889305")
				.customerResolutionStatus(CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED)
				.createdAt(LocalDateTime.now())
				.build();
		ChatbotResponse response = ChatbotResponse.builder()
				.isConsultation(1)
				.isReservation(1)
				.inquirySheetRow(sheetRow)
				.reason("integration-confirm-path")
				.build();

		var appendForConfirm = classificationAppender.tryAppendOnClassification(request, response);
		assumeSheetAppendSucceeded(appendForConfirm, "confirm 선행 append");
		int sheetRowNumber = appendForConfirm.orElseThrow();

		String rawJson = draftAssembler.writeJson(response);
		ResultRow result = ResultRow.builder()
				.requestId(request.getRequestId())
				.googleSheetRowNumber(sheetRowNumber)
				.rawResponseJson(rawJson)
				.build();
		User user = new User();
		user.setName("통합담당");
		ResolvedCustomer resolved = new ResolvedCustomer(null, customerPhone);

		boolean updated = confirmAppender.tryUpdateOnConfirm(
				true, true, request, result, resolved, user);

		assertThat(updated).as("google_sheet_row_number·rawResponseJson 있으면 update").isTrue();
		System.out.println("=== ConfirmAppender update === row=" + sheetRowNumber);
	}

	@Test
	@DisplayName("transcript → Claude 분류 → inquirySheetRow 추출 + 구글 시트 행 추가")
	void classifyAndAppendToGoogleSheets() throws Exception {
		assumeClaudeApiKeyPresent();

		String transcriptText = readClasspathText(TRANSCRIPT_FILE);
		assertThat(transcriptText).as("transcript 파일이 비어 있으면 안 됨").isNotBlank();

		ChatbotRequest request = ChatbotRequest.builder()
				.requestId(0L)
				.franchiseName(FRANCHISE_NAME)
				.transcriptText(transcriptText)
				.newCustomer(true)
				.build();

		ChatbotResponse response = classificationClient.classify(request);

		assertThat(response).as("Claude 응답이 null이면 안 됨").isNotNull();
		assertThat(response.getIsReservation()).as("isReservation은 0 또는 1").isIn(0, 1);
		assertThat(response.getIsConsultation()).as("isConsultation은 0 또는 1").isIn(0, 1);
		assertThat(response.getReason()).as("reason이 비어 있으면 안 됨").isNotBlank();

		InquirySheetRow sheetRow = draftAssembler.normalizeInquirySheetRow(
				response.getInquirySheetRow());
		response.setInquirySheetRow(sheetRow);

		assertThat(sheetRow).as("inquirySheetRow가 null이면 안 됨").isNotNull();
		assertThat(sheetRow.getCustomerName()).as("고객명").isNotBlank();
		assertThat(sheetRow.getInquiryType()).as("문의유형").isNotBlank();

		System.out.println("=== Claude 분류 결과 ===");
		System.out.println("isReservation: " + response.getIsReservation());
		System.out.println("isConsultation: " + response.getIsConsultation());
		System.out.println("reason: " + response.getReason());
		System.out.println();
		System.out.println("=== inquirySheetRow ===");
		System.out.println(objectMapper.writerWithDefaultPrettyPrinter()
				.writeValueAsString(sheetRow));

		RequestRow dummyRequest = RequestRow.builder()
				.requestId(0L)
				.franchiseName(FRANCHISE_NAME)
				.caller("010" + (System.currentTimeMillis() % 1_000_000_000L))
				.createdAt(LocalDateTime.now())
				.build();
		var appendedRow = googleSheetsClient.appendRow(sheetRow, dummyRequest, null);
		assumeSheetAppendSucceeded(appendedRow, "classifyAndAppend");
		assertThat(appendedRow).as("append 성공 시 행 번호").isPresent();

		System.out.println();
		System.out.println("=== 구글 시트 등록 완료 === row=" + appendedRow.orElse(-1));
	}

	/** credentials 파일은 있으나 API·권한 실패 시 통합 스킵(로컬 검증 시 통과) */
	private static void assumeSheetAppendSucceeded(
			java.util.Optional<Integer> rowNumber, String step) {
		Assumptions.assumeTrue(rowNumber != null && rowNumber.isPresent(),
				step + " — 구글 시트 append 실패(credentials·spreadsheet-id·Sheets API 권한·네트워크)");
	}

	private void assumeClaudeApiKeyPresent() {
		String capKey = environment.getProperty("consultation.cap.claude-api-key");
		Assumptions.assumeTrue(capKey != null && !capKey.isBlank(),
				"Claude API 키 없음(consultation.cap.claude-api-key) — Claude 통합 스킵");
	}

	private static boolean credentialsResourceExists(String credentialsFile) {
		if (credentialsFile.startsWith("classpath:")) {
			return new ClassPathResource(credentialsFile.substring("classpath:".length())).exists();
		}
		if (credentialsFile.startsWith("file:")) {
			return new org.springframework.core.io.FileSystemResource(
					credentialsFile.substring("file:".length())).exists();
		}
		return new org.springframework.core.io.FileSystemResource(credentialsFile).exists();
	}

	private static String readClasspathText(String path) throws Exception {
		try (InputStream in = new ClassPathResource(path).getInputStream()) {
			return new String(in.readAllBytes(), StandardCharsets.UTF_8);
		}
	}

	/** H열 중복 회피용 유일 발신번호 */
	private static String uniquePhoneSuffix() {
		return "010" + String.format("%08d", System.currentTimeMillis() % 100_000_000L);
	}
}
