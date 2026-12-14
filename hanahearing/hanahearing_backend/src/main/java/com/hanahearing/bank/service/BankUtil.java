package com.hanahearing.bank.service;

import static com.hanahearing.common.CaffeineCacheManager.bankAccessTokenCache;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.bank.dto.req.EnrollBankReq;
import com.hanahearing.bank.dto.req.InquiryBankReq;
import com.hanahearing.bank.dto.req.TransferBankReq;
import com.hanahearing.common.utils.AESEncryptUtils;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import jakarta.annotation.PostConstruct;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Base64;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.Map;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Slf4j
@Component
@RequiredArgsConstructor
public class BankUtil {

	private final WebClient webClient;

	@Value("${bank.client-id}")
	private String clientId;

	@Value("${bank.secret}")
	private String secret;

	@Value("${bank.uri}")
	private String uri;

	@Value("${bank.sub-channel}")
	private String subChannel;

	@Value("${bank.account-no}")
	private String accountNo;

	private final Environment env;
	private final AESEncryptUtils aesEncryptUtils;

	@PostConstruct
	public void init() {
		if (Arrays.asList(env.getActiveProfiles()).contains("prod")) {
			secret = aesEncryptUtils.decrypt(secret);
			clientId = aesEncryptUtils.decrypt(clientId);
		}
	}

	// 이체
	public Map transferBank(TransferBankReq req) {
		String uriPath = "/v2/firm/transfer";
		log.info("[SHINHAN_BANK] ========== 신한은행 이체 시작 ==========");
		log.info(
				"[SHINHAN_BANK] 입금은행코드: " + req.getInBankCode() + ", 입금계좌: " + req.getInAccountNo());
		log.info(
				"[SHINHAN_BANK] 이체금액: " + req.getTransferAmount() + ", 메모: " + req.getOutMemo());

		String bankAccessToken = getBankAccessToken();
		log.info(
				"[SHINHAN_BANK] 토큰 조회 완료 - 토큰 길이: " + (bankAccessToken != null ? bankAccessToken.length()
						: "null"));

		// ===== body 구성 =====
		Map<String, Object> root = new HashMap<>();

		// dataHeader
		Map<String, Object> dataHeader = new HashMap<>();
		dataHeader.put("subChannel", subChannel);
		root.put("dataHeader", dataHeader);

		// dataBody
		Map<String, Object> dataBody = new LinkedHashMap<>();

		// 테스트 데이터
		//		dataBody.put("출금계좌번호", "140014749074");
		//		dataBody.put("출금거래메모", "테스트출금메모5");
		//		dataBody.put("입금은행코드", "088");
		//		dataBody.put("입금계좌번호", "100028453900");
		//		dataBody.put("입금거래메모", "테스트입금메모5");
		//		dataBody.put("이체금액", "5");
		dataBody.put("출금계좌번호", accountNo);
		log.info(
				"[SHINHAN_BANK] 출금계좌번호 설정: " + accountNo + " (null=" + (accountNo == null) + ", empty=" + (
						accountNo != null && accountNo.isEmpty()) + ")");
		dataBody.put("입금은행코드", req.getInBankCode());
		dataBody.put("입금계좌번호", req.getInAccountNo());
		dataBody.put("이체금액", req.getTransferAmount());
		if (req.getOutMemo() != null) {
			dataBody.put("출금거래메모", req.getOutMemo());
		}
		if (req.getInMemo() != null) {
			dataBody.put("입금거래메모", req.getInMemo());
		}
		root.put("dataBody", dataBody);

		String body;
		try {
			ObjectMapper mapper = new ObjectMapper();
			body = mapper.writeValueAsString(root);
			log.info("[SHINHAN_BANK] 요청 바디 생성 완료 - 길이: " + body.length());
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 요청 바디 생성 실패");
			e.printStackTrace();
			throw new CommonException(ExceptionCode.BANK_FAILED_TRANSFER_GENERATE_BODY);
		}
		// ===== body 구성 끝 =====

		String clientIp;
		try {
			clientIp = getIp();
			log.info("[SHINHAN_BANK] 클라이언트 IP 조회: " + clientIp);
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 클라이언트 IP 조회 실패");
			e.printStackTrace();
			throw e;
		}

		Map apiRes = null;
		try {
			log.info("[SHINHAN_BANK] 신한은행 API 호출 시작 - URI: " + uri + uriPath);
			String hsKey = hashingData(body);
			log.info("[SHINHAN_BANK] 해시 생성 완료 - hsKey: " + hsKey);

			apiRes = webClient.post()
					.uri(uri + uriPath)
					.header("Content-Type", "application/json; charset=UTF-8")
					.header("apiKey", clientId)
					.header("Authorization", "Bearer " + bankAccessToken)
					.header("hsKey", hsKey)
					.header("clientIp", clientIp)
					.bodyValue(body)
					.retrieve()
					.bodyToMono(Map.class)
					.block();

			log.info("[SHINHAN_BANK] 신한은행 API 응답 수신: " + apiRes);
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 신한은행 API 호출 중 예외 발생: " + apiRes);
			e.printStackTrace();
			throw e;
		}

		if (apiRes == null) {
			log.info("[SHINHAN_BANK] 신한은행 API 응답이 null");
			throw new CommonException(ExceptionCode.BANK_FAILED_TRANSFER_NO_RESPONSE);
		}

		Map apiResDataHeader = (Map) apiRes.get("dataHeader");
		String successCode = (String) apiResDataHeader.get("successCode");
		String resultCode = (String) apiResDataHeader.get("resultCode");
		String resultMessage = (String) apiResDataHeader.get("resultMessage");

		log.info(
				"[SHINHAN_BANK] 응답 상세 - successCode: " + successCode + ", resultCode: " + resultCode
						+ ", resultMessage: " + resultMessage);

		if (!successCode.equals("0")) {
			log.info("[SHINHAN_BANK] 이체 실패 - " + resultMessage + "(" + resultCode + ")");
			throw new CommonException("E950099", resultMessage + "(" + resultCode + ")");
		}

		log.info("[SHINHAN_BANK] ========== 신한은행 이체 성공 ==========");
		return apiRes;
	}

	// 거래 계좌 등록
	public Map enrollBankAccount(EnrollBankReq req) {
		String targetBankCode = req.getTargetBankCode();
		String targetAccountNo = req.getTargetAccountNo();
		String targetAccountAlias = req.getTargetAccountAlias();

		String uriPath = "/v2/firm/transfer/receiving-account-enrollment";
		log.info("[SHINHAN_BANK] ========== 신한은행 계좌 등록 시작 ==========");
		log.info(
				"[SHINHAN_BANK] 입금은행코드: " + targetBankCode + ", 입금계좌: " + targetAccountNo + ", 별명: "
						+ targetAccountAlias);

		String bankAccessToken = getBankAccessToken();
		log.info("[SHINHAN_BANK] 토큰 조회 완료");

		// ===== body 구성 =====
		Map<String, Object> root = new HashMap<>();

		// dataHeader
		Map<String, Object> dataHeader = new HashMap<>();
		dataHeader.put("subChannel", subChannel);
		root.put("dataHeader", dataHeader);

		// dataBody
		Map<String, Object> dataBody = new LinkedHashMap<>();
		dataBody.put("입금은행코드", targetBankCode);
		dataBody.put("입금계좌번호", targetAccountNo);
		dataBody.put("입금계좌별명", targetAccountAlias);
		root.put("dataBody", dataBody);

		String body;
		try {
			ObjectMapper mapper = new ObjectMapper();
			body = mapper.writeValueAsString(root);
			log.info("[SHINHAN_BANK] 계좌 등록 요청 바디 생성 완료");
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 계좌 등록 요청 바디 생성 실패");
			e.printStackTrace();
			throw new CommonException(ExceptionCode.BANK_FAILED_ENROLLMENT_GENERATE_BODY);
		}
		// ===== body 구성 끝 =====

		String clientIp;
		try {
			clientIp = getIp();
			log.info("[SHINHAN_BANK] 클라이언트 IP 조회: " + clientIp);
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 클라이언트 IP 조회 실패");
			e.printStackTrace();
			throw e;
		}

		Map apiRes = null;
		try {
			log.info("[SHINHAN_BANK] 신한은행 계좌 등록 API 호출 시작 - URI: " + uri + uriPath);
			apiRes = webClient.post()
					.uri(uri + uriPath)
					.header("Content-Type", "application/json; charset=UTF-8")
					.header("apiKey", clientId)
					.header("Authorization", "Bearer " + bankAccessToken)
					.header("hsKey", hashingData(body))
					.header("clientIp", clientIp)
					.bodyValue(body)
					.retrieve()
					.bodyToMono(Map.class)
					.block();

			log.info("[SHINHAN_BANK] 신한은행 계좌 등록 API 응답 수신: " + apiRes);
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 신한은행 계좌 등록 API 호출 중 예외 발생: " + apiRes);
			e.printStackTrace();
			throw e;
		}

		if (apiRes == null) {
			log.info("[SHINHAN_BANK] 신한은행 계좌 등록 API 응답이 null");
			throw new CommonException(ExceptionCode.BANK_FAILED_ENROLLMENT_NO_RESPONSE);
		}

		Map apiResDataHeader = (Map) apiRes.get("dataHeader");
		String successCode = (String) apiResDataHeader.get("successCode");
		String resultCode = (String) apiResDataHeader.get("resultCode");
		String resultMessage = (String) apiResDataHeader.get("resultMessage");

		log.info(
				"[SHINHAN_BANK] 계좌 등록 응답 상세 - successCode: " + successCode + ", resultCode: " + resultCode
						+ ", resultMessage: " + resultMessage);

		if (!successCode.equals("0") && resultMessage != null && !resultMessage.replaceAll(" ", "")
				.contains("기등록")) {
			log.info("[SHINHAN_BANK] 계좌 등록 실패 - " + resultMessage + "(" + resultCode + ")");
			throw new CommonException("E950099", resultMessage + "(" + resultCode + ")");
		}

		log.info("[SHINHAN_BANK] ========== 신한은행 계좌 등록 성공 ==========");
		return apiRes;
	}

	// 이체 결과 조회
	public Map transferBankInquiry(InquiryBankReq req) {
		String transferDate = req.getTransferDate();
		String transferInquiryCode = req.getTransferInquiryCode();

		String uriPath = "/v2/firm/transfer/result";
		String bankAccessToken = getBankAccessToken();

		// ===== body 구성 =====
		Map<String, Object> root = new HashMap<>();

		// dataHeader
		Map<String, Object> dataHeader = new HashMap<>();
		dataHeader.put("subChannel", subChannel);
		root.put("dataHeader", dataHeader);

		// dataBody
		Map<String, Object> dataBody = new LinkedHashMap<>();
		dataBody.put("이체일", transferDate);
		dataBody.put("조회고유번호", transferInquiryCode);
		root.put("dataBody", dataBody);

		String body;
		try {
			ObjectMapper mapper = new ObjectMapper();
			body = mapper.writeValueAsString(root);
		} catch (Exception e) {
			throw new CommonException(ExceptionCode.BANK_FAILED_TRANSFER_INQUIRY_GENERATE_BODY);
		}
		// ===== body 구성 끝 =====

		Map apiRes = null;
		apiRes = webClient.post()
				.uri(uri + uriPath)
				.header("Content-Type", "application/json; charset=UTF-8")
				.header("apiKey", clientId)
				.header("Authorization", "Bearer " + bankAccessToken)
				.header("hsKey", hashingData(body))
				.header("clientIp", getIp())
				.bodyValue(body)
				.retrieve()
				.bodyToMono(Map.class)
				.block();

		if (apiRes == null) {
			throw new CommonException(ExceptionCode.BANK_FAILED_TRANSFER_INQUIRY_NO_RESPONSE);
		}

		return apiRes;
	}

	// 캐싱 접근 키가 없을 경우 신규 발급, 있으면 캐싱된 접근 키 얻기
	private String getBankAccessToken() {
		log.info("[SHINHAN_BANK] 토큰 캐시 확인");
		return bankAccessTokenCache.get("accessToken", k -> getNewBankAccessToken());
	}

	// 신규 접근 키 발급
	private String getNewBankAccessToken() {
		String uriPath = "/v1/oauth/partner/token";
		log.info("[SHINHAN_BANK] ========== 신한은행 토큰 신규 발급 시작 ==========");
		log.info("[SHINHAN_BANK] clientId: " + (clientId != null ?
				clientId.substring(0, Math.min(10, clientId.length())) + "***" : "null") + ", uri: " + uri
				+ uriPath);

		String timestamp = String.valueOf(System.currentTimeMillis() / 1000);
		String clientHash = hashingData(timestamp + "|" + clientId);
		log.info("[SHINHAN_BANK] 타임스탬프: " + timestamp + ", 클라이언트 해시 생성 완료");

		String body;
		try {
			body = "client_id=" + URLEncoder.encode(clientId, StandardCharsets.UTF_8) +
					"&scope=oob" +
					"&grant_type=client_credentials" +
					"&timestamp=" + timestamp +
					"&client_hash=" + URLEncoder.encode(clientHash, StandardCharsets.UTF_8);
			log.info("[SHINHAN_BANK] 토큰 요청 바디 생성 완료");
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 토큰 요청 바디 생성 실패");
			e.printStackTrace();
			throw new CommonException(ExceptionCode.BANK_FAILED_GET_ACCESS_TOKEN_GENERATE_BODY);
		}

		Map apiRes = null;

		try {
			log.info("[SHINHAN_BANK] 신한은행 토큰 API 호출 시작");
			log.info("[SHINHAN_BANK] 요청 URL: " + uri + uriPath);
			log.info("[SHINHAN_BANK] 요청 Body: " + body);
			apiRes = webClient.post()
					.uri(uri + uriPath)
					.header("Content-Type", "application/x-www-form-urlencoded; charset=UTF-8")
					.bodyValue(body)
					.retrieve()
					.bodyToMono(Map.class)
					.block();

			log.info("[SHINHAN_BANK] 신한은행 토큰 API 응답 수신: " + apiRes);
		} catch (Exception e) {
			log.info("[SHINHAN_BANK] 신한은행 토큰 API 호출 중 예외 발생: " + apiRes);
			e.printStackTrace();
			throw e;
		}

		if (apiRes == null) {
			log.info("[SHINHAN_BANK] 신한은행 토큰 API 응답이 null");
			throw new CommonException(ExceptionCode.BANK_FAILED_GET_ACCESS_TOKEN_NO_RESPONSE);
		}

		Map dataBody = (Map) apiRes.get("dataBody");
		String accessToken = (String) dataBody.get("access_token");
		log.info("[SHINHAN_BANK] 토큰 추출 - 토큰 존재: " + (accessToken != null));

		if (accessToken == null) {
			log.info("[SHINHAN_BANK] 응답에서 access_token 필드 없음");
			throw new CommonException(ExceptionCode.BANK_FAILED_GET_ACCESS_TOKEN_NO_ACCESS_TOKEN);
		}

		log.info("[SHINHAN_BANK] ========== 신한은행 토큰 신규 발급 성공 ==========");
		return accessToken;
	}

	// HMAC SHA256 후 base64 encoding
	private String hashingData(String data) {
		try {
			Mac mac = Mac.getInstance("HmacSHA256");
			SecretKeySpec keySpec = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8),
					"HmacSHA256");
			mac.init(keySpec);

			byte[] rawHmac = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
			return Base64.getEncoder().encodeToString(rawHmac);
		} catch (Exception e) {
			throw new CommonException(ExceptionCode.BANK_FAILED_HASHING);
		}
	}

	// 외부 IP 얻기
	private String getIp() {
		try {
			URL url = new URL("https://api.ipify.org"); // 간단한 외부 IP 서비스
			BufferedReader br = new BufferedReader(new InputStreamReader(url.openStream()));

			return br.readLine();
		} catch (Exception e) {
			throw new CommonException(ExceptionCode.BANK_FAILED_GET_IP);
		}
	}
}
