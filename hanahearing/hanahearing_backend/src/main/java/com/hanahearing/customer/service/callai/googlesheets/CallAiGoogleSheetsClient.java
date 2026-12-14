package com.hanahearing.customer.service.callai.googlesheets;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.auth.oauth2.GoogleCredentials;
import com.google.auth.oauth2.ServiceAccountCredentials;
import com.hanahearing.common.utils.PhoneNumberUtils;
import com.hanahearing.common.utils.StringProcessingUtils;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.service.callai.config.CallAiProperties;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.lang3.StringUtils;
import org.springframework.core.io.DefaultResourceLoader;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

/** 미등록 고객 문의 기록을 Google Sheets에 한 행으로 추가한다 (Service Account + REST API). */
@Component
@RequiredArgsConstructor
@Slf4j
public class CallAiGoogleSheetsClient {

	private static final String SHEETS_API_BASE = "https://sheets.googleapis.com/v4/spreadsheets";
	private static final String SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets";
	private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd");
	private static final DateTimeFormatter TIME_FMT = DateTimeFormatter.ofPattern("HH:mm");
	private static final Pattern UPDATED_RANGE_ROW = Pattern.compile("!(?:[^!]*?)(\\d+)");
	/** 시트 빈 칸 표시 — 공백 대신 하이픈 */
	private static final String SHEET_EMPTY_MARKER = "-";

	/** range는 URLEncoder로 1회만 인코딩 — WebClient .uri(String)은 재인코딩하므로 URI.create 사용 */

	private final CallAiProperties callAiProperties;
	private final WebClient.Builder webClientBuilder;
	private final ObjectMapper objectMapper;

	private GoogleCredentials credentials;

	@PostConstruct
	public void init() {
		CallAiProperties.GoogleSheets config = callAiProperties.getGoogleSheets();
		if (!config.isEnabled()) {
			log.info("[call-ai-sheets] 구글 시트 연동 비활성");
			return;
		}
		try {
			credentials = loadCredentials(config.getCredentialsFile());
			log.info("[call-ai-sheets] 구글 시트 연동 초기화 완료");
		} catch (Exception e) {
			log.error("[call-ai-sheets] 서비스 계정 인증 초기화 실패", e);
		}
	}

	/** 시트 H열(전화번호)에 동일 번호가 이미 있으면 true. 호출부는 고객 leg 번호를 넘긴다. 비활성·인증 실패 시 false(append 허용). */
	public boolean isPhoneAlreadyRegistered(String contactNumber) {
		CallAiProperties.GoogleSheets config = callAiProperties.getGoogleSheets();
		if (!config.isEnabled() || credentials == null) {
			return false;
		}
		String targetDigits = PhoneNumberUtils.normalizeDigitsOnly(contactNumber);
		if (targetDigits == null) {
			return false;
		}
		try {
			credentials.refreshIfExpired();
			String accessToken = credentials.getAccessToken().getTokenValue();
			String range = config.getSheetName() + "!H:H";
			String encodedRange = URLEncoder.encode(range, StandardCharsets.UTF_8);
			String url = SHEETS_API_BASE + "/" + config.getSpreadsheetId()
					+ "/values/" + encodedRange;

			String responseBody = webClientBuilder.build()
					.get()
					.uri(URI.create(url))
					.header("Authorization", "Bearer " + accessToken)
					.retrieve()
					.bodyToMono(String.class)
					.block();

			if (responseBody == null || responseBody.isBlank()) {
				return false;
			}
			JsonNode root = objectMapper.readTree(responseBody);
			JsonNode values = root.get("values");
			if (values == null || !values.isArray()) {
				return false;
			}
			for (JsonNode row : values) {
				if (!row.isArray() || row.isEmpty()) {
					continue;
				}
				String cell = row.get(0).asText("");
				String cellDigits = PhoneNumberUtils.normalizeDigitsOnly(cell);
				if (targetDigits.equals(cellDigits)) {
					return true;
				}
			}
			return false;
		} catch (Exception e) {
			log.warn("[call-ai-sheets] H열 중복 조회 실패 — append는 진행", e);
			return false;
		}
	}

	/**
	 * inquirySheetRow + request 메타를 시트 한 행으로 추가한다.
	 * 성공 시 추가된 행 번호(1-based), 실패·비활성 시 empty. 예외는 밖으로 던지지 않는다.
	 */
	public Optional<Integer> appendRow(InquirySheetRow row, RequestRow request, String managerName) {
		CallAiProperties.GoogleSheets config = callAiProperties.getGoogleSheets();
		if (!config.isEnabled() || credentials == null) {
			return Optional.empty();
		}
		try {
			credentials.refreshIfExpired();
			String accessToken = credentials.getAccessToken().getTokenValue();
			List<Object> values = buildRowValues(row, request, managerName);
			Map<String, Object> body = Map.of("values", List.of(values));

			String range = config.getSheetName() + "!A:Z";
			String encodedAppendRange = URLEncoder.encode(range, StandardCharsets.UTF_8);
			String url = SHEETS_API_BASE + "/" + config.getSpreadsheetId()
					+ "/values/" + encodedAppendRange + ":append?valueInputOption=USER_ENTERED";

			log.info("[call-ai-sheets] 구글 시트 append requestId={}", request.getRequestId());

			String responseBody = webClientBuilder.build()
					.post()
					.uri(URI.create(url))
					.header("Authorization", "Bearer " + accessToken)
					.contentType(MediaType.APPLICATION_JSON)
					.bodyValue(body)
					.retrieve()
					.bodyToMono(String.class)
					.block();

			Integer rowNumber = parseAppendedRowNumber(responseBody);
			if (rowNumber != null) {
				log.info("[call-ai-sheets] 구글 시트 행 추가 완료 requestId={} row={}",
						request.getRequestId(), rowNumber);
			} else {
				log.warn("[call-ai-sheets] 구글 시트 append 응답에서 행 번호 파싱 실패 requestId={} body={}",
						request.getRequestId(), responseBody);
			}
			return Optional.ofNullable(rowNumber);
		} catch (Exception e) {
			log.warn("[call-ai-sheets] 구글 시트 등록 실패 requestId={}", request.getRequestId(), e);
			return Optional.empty();
		}
	}

	/**
	 * 저장된 행 번호(1-based)에 시트 한 행을 덮어쓴다.
	 * 성공 시 true, 실패·비활성 시 false. 예외는 밖으로 던지지 않는다.
	 */
	public boolean updateRow(int rowNumber, InquirySheetRow row, RequestRow request, String managerName) {
		CallAiProperties.GoogleSheets config = callAiProperties.getGoogleSheets();
		if (!config.isEnabled() || credentials == null || rowNumber < 1) {
			return false;
		}
		try {
			credentials.refreshIfExpired();
			String accessToken = credentials.getAccessToken().getTokenValue();
			List<Object> values = buildRowValues(row, request, managerName);
			Map<String, Object> body = Map.of("values", List.of(values));

			String range = config.getSheetName() + "!A" + rowNumber + ":Z" + rowNumber;
			String encodedRange = URLEncoder.encode(range, StandardCharsets.UTF_8);
			String url = SHEETS_API_BASE + "/" + config.getSpreadsheetId()
					+ "/values/" + encodedRange + "?valueInputOption=USER_ENTERED";

			log.info("[call-ai-sheets] 구글 시트 update requestId={} row={}",
					request.getRequestId(), rowNumber);

			webClientBuilder.build()
					.put()
					.uri(URI.create(url))
					.header("Authorization", "Bearer " + accessToken)
					.contentType(MediaType.APPLICATION_JSON)
					.bodyValue(body)
					.retrieve()
					.bodyToMono(String.class)
					.block();

			log.info("[call-ai-sheets] 구글 시트 행 업데이트 완료 requestId={} row={}",
					request.getRequestId(), rowNumber);
			return true;
		} catch (Exception e) {
			log.warn("[call-ai-sheets] 구글 시트 업데이트 실패 requestId={} row={}",
					request.getRequestId(), rowNumber, e);
			return false;
		}
	}

	/** append 응답 updates.updatedRange 에서 행 번호(1-based) 추출 */
	private Integer parseAppendedRowNumber(String responseBody) {
		if (responseBody == null || responseBody.isBlank()) {
			return null;
		}
		try {
			JsonNode updates = objectMapper.readTree(responseBody).path("updates");
			String updatedRange = updates.path("updatedRange").asText(null);
			if (updatedRange == null || updatedRange.isBlank()) {
				return null;
			}
			Matcher matcher = UPDATED_RANGE_ROW.matcher(updatedRange);
			if (matcher.find()) {
				return Integer.parseInt(matcher.group(1));
			}
		} catch (Exception e) {
			log.warn("[call-ai-sheets] append 응답 JSON 파싱 실패", e);
		}
		return null;
	}

	/** 구글 시트 컬럼 순서에 맞게 행 데이터를 조립한다. 빈 값은 {@link #SHEET_EMPTY_MARKER}. */
	List<Object> buildRowValues(InquirySheetRow row, RequestRow request, String managerName) {
		List<Object> values = new ArrayList<>();
		LocalDateTime callTime = request.getCreatedAt();
		values.add(sheetCellOrDash(callTime != null ? callTime.format(DATE_FMT) : null));   // 접수일
		values.add(sheetCellOrDash(callTime != null ? callTime.format(TIME_FMT) : null));   // 접수시간
		values.add(sheetCellOrDash(request.getFranchiseName()));              // 센터명
		values.add(sheetCellOrDash(managerName));                             // 담당자
		values.add(deriveTransferFlag(row));                              // 이관/대리 여부 (O/X)
		values.add(sheetCellOrDash(row.getTransferCenter()));                 // 이관/대리 센터
		values.add(sheetCellOrDash(row.getInquiryChannel()));                 // 문의경로
		values.add(toSheetPhoneCell(row != null ? row.getContactNumber() : null)); // 전화번호 (H열)
		values.add(sheetCellOrDash(row.getCustomerName()));                   // 고객명
		values.add(sheetCellOrDash(row.getResidence()));                      // 거주지
		values.add(sheetCellOrDash(row.getCounselor()));                      // 상담자구분
		values.add(sheetCellOrDash(row.getWearer()));                         // 착용자구분
		values.add(sheetCellOrDash(row.getWearerAge()));                      // 착용자 연령
		values.add(sheetCellOrDash(row.getPreviousExperience()));             // 기존착용경험
		values.add(sheetCellOrDash(row.getInquiryType()));                    // 문의유형
		values.add(sheetCellOrDash(detailTagsJoined(row)));                   // 세부태그
		values.add(sheetCellOrDash(row.getInterestedBrand()));                // 관심브랜드
		values.add(sheetCellOrDash(row.getRecommendedBrand()));               // 안내브랜드
		values.add(sheetCellOrDash(row.getInquiryProduct()));                 // 문의제품
		values.add(sheetCellOrDash(row.getInquirySummary()));                 // 문의내용요약
		values.add(sheetCellOrDash(row.getHasReservation()));                 // 예약여부
		values.add(sheetCellOrDash(row.getVisitIntention()));                 // 방문의사
		values.add(sheetCellOrDash(row.getPurchaseProbability()));             // 구매가능성
		values.add(sheetCellOrDash(row.getFollowUpAction()));                 // 후속조치
		values.add(sheetCellOrDash(row.getFollowUpDate()));                   // 후속예정일
		values.add(sheetCellOrDash(row.getRemarks()));                        // 비고
		return values;
	}

	private static String detailTagsJoined(InquirySheetRow row) {
		if (row == null || row.getDetailTags() == null || row.getDetailTags().isEmpty()) {
			return null;
		}
		return String.join(", ", row.getDetailTags());
	}

	/** null·공백이면 시트용 {@code -}, 아니면 trim된 원문 */
	private static String sheetCellOrDash(String value) {
		if (value == null || value.isBlank()) {
			return SHEET_EMPTY_MARKER;
		}
		return value.trim();
	}

	private GoogleCredentials loadCredentials(String credentialsPath) throws IOException {
		Resource resource = new DefaultResourceLoader().getResource(credentialsPath);
		try (InputStream in = resource.getInputStream()) {
			return ServiceAccountCredentials.fromStream(in)
					.createScoped(Collections.singletonList(SHEETS_SCOPE));
		}
	}

	/** 문의내용요약(T)·후속조치(X)·비고(Z)에 "이관"/"대리"/"전환" 키워드가 있으면 "O", 없으면 "X" */
	private static String deriveTransferFlag(InquirySheetRow row) {
		return containsTransferKeyword(row.getInquirySummary())
				|| containsTransferKeyword(row.getFollowUpAction())
				|| containsTransferKeyword(row.getRemarks())
						? "O" : "X";
	}

	private static boolean containsTransferKeyword(String text) {
		if (text == null || text.isEmpty()) {
			return false;
		}
		return text.contains("이관") || text.contains("대리") || text.contains("전환");
	}

	/**
	 * H열: {@link InquirySheetRow#getContactNumber()}(CallLegResolver 고객 leg). GPT contactNumber와 무관.
	 * {@link StringProcessingUtils#formatPhoneNumber}로 하이픈 포맷 후, {@code USER_ENTERED} 텍스트 셀 강제({@code '}).
	 */
	static String toSheetPhoneCell(String rawPhone) {
		if (StringUtils.isBlank(rawPhone)) {
			return SHEET_EMPTY_MARKER;
		}
		String formatted = StringProcessingUtils.formatPhoneNumber(rawPhone.trim());
		if (StringUtils.isBlank(formatted)) {
			return SHEET_EMPTY_MARKER;
		}
		return formatted.startsWith("'") ? formatted : "'" + formatted;
	}
}
