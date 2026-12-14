package com.hanahearing_mobile.auth.service;

import com.hanahearing_mobile.auth.dto.MoAppCodeAccountSummaryRow;
import com.hanahearing_mobile.auth.dto.MoAppCodeOtpLoginRow;
import com.hanahearing_mobile.auth.dto.request.FcmTokenSaveRequest;
import com.hanahearing_mobile.auth.dto.request.MobileAccountSummaryRequest;
import com.hanahearing_mobile.auth.dto.request.MobileLoginRequest;
import com.hanahearing_mobile.auth.dto.request.MobileReissueRequest;
import com.hanahearing_mobile.auth.dto.response.MobileAccountSummaryResponse;
import com.hanahearing_mobile.auth.dto.response.MobileLoginResponse;
import com.hanahearing_mobile.auth.mapper.MoAppCodeAuthMapper;
import com.hanahearing_mobile.common.config.security.MobileAppPrincipal;
import com.hanahearing_mobile.common.config.security.TokenProvider;
import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import com.hanahearing_mobile.terms.dto.response.TermsResponse;
import com.hanahearing_mobile.terms.mapper.TermsMapper;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.Arrays;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** OTP 단독 로그인·토큰 재발급 */
@Service
@Profile("!test")
@RequiredArgsConstructor
public class AuthenticationService {

	/** 0 = exp 클레임 없음(만료 없음) */
	private static final long ACCESS_TOKEN_SECONDS = 0L;
	private static final long REFRESH_TOKEN_SECONDS = 0L;

	/** 테스트용 백도어 OTP — 운영(prod) 외 환경에서만 동작 */
	private static final String BACKDOOR_OTP = "999999";
	private static final Long BACKDOOR_CUSTOMER_ID = 52692L;

	private final MoAppCodeAuthMapper moAppCodeAuthMapper;
	private final TermsMapper termsMapper;
	private final TokenProvider tokenProvider;
	private final Environment environment;

	@Value("${mobile.otp.expiry-minutes:3}")
	private int otpExpiryMinutes;

	@Transactional
	public MobileLoginResponse login(MobileLoginRequest request) {
		String otp = request.getOtp().trim();

		// 테스트용 백도어: 999999 입력 시 고정 고객(customer_id=52692)으로 로그인 (운영 제외)
		if (isBackdoorEnabled() && BACKDOOR_OTP.equals(otp)) {
			MoAppCodeOtpLoginRow backdoorRow =
					moAppCodeAuthMapper.selectOtpLoginRowByCustomerId(BACKDOOR_CUSTOMER_ID);
			if (backdoorRow == null) {
				throw new CommonException(CommonExceptionCode.INVALID_OTP);
			}
			return buildLoginResponse(backdoorRow);
		}

		MoAppCodeOtpLoginRow otpRow = moAppCodeAuthMapper.selectValidOtpByOtp(otp, otpExpiryMinutes);
		if (otpRow == null) {
			throw new CommonException(CommonExceptionCode.INVALID_OTP);
		}

		int updated = moAppCodeAuthMapper.markOtpUsed(otpRow.getAppCodeOtpHistoryId());
		if (updated == 0) {
			throw new CommonException(CommonExceptionCode.INVALID_OTP);
		}

		return buildLoginResponse(otpRow);
	}

	/** 운영(prod) 프로파일이 아니면 백도어 허용 */
	private boolean isBackdoorEnabled() {
		return !Arrays.asList(environment.getActiveProfiles()).contains("prod");
	}

	private MobileLoginResponse buildLoginResponse(MoAppCodeOtpLoginRow otpRow) {
		MobileAppPrincipal principal = MobileAppPrincipal.builder()
				.code(otpRow.getCode())
				.build();

		MobileLoginResponse tokens = issueTokens(principal);
		return MobileLoginResponse.builder()
				.code(tokens.getCode())
				.accessToken(tokens.getAccessToken())
				.refreshToken(tokens.getRefreshToken())
				.tutorialEmaCompleted(otpRow.getTutorialEmaCompletedAt() != null)
				.tutorialGuideCompleted(otpRow.getTutorialGuideCompletedAt() != null)
				.termsAgreed(otpRow.getTermsAgreedAt() != null)
				.build();
	}

	/**
	 * 약관 동의.
	 * - mo_app_code.terms_agreed_at 타임스탬프 기록(기존 유지)
	 * - 동의한 terms_id 별 이력(mo_terms_agreement) UPSERT — 버전은 공용 terms 테이블 현재값으로 저장
	 */
	@Transactional
	public void agreeTerms(String code, List<Integer> termsIds) {
		assertAppCodeExists(code);
		moAppCodeAuthMapper.markTermsAgreedAt(code);

		if (termsIds == null || termsIds.isEmpty()) {
			return;
		}

		Long appCodeId = moAppCodeAuthMapper.selectAppCodeIdByCode(code);
		if (appCodeId == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		// 클라이언트가 보낸 termsId 만 신뢰하되, 버전은 DB 의 현재 약관 버전을 기록한다.
		// version 컬럼은 nullable 이므로 Collectors.toMap(NPE) 대신 HashMap 사용
		Map<Integer, String> versionByTermsId = new HashMap<>();
		for (TermsResponse term : termsMapper.findAllTerms()) {
			versionByTermsId.put(term.getTermsId(), term.getVersion());
		}

		for (Integer termsId : termsIds) {
			if (termsId == null || !versionByTermsId.containsKey(termsId)) {
				continue;
			}
			termsMapper.upsertTermsAgreement(appCodeId, termsId, versionByTermsId.get(termsId));
		}
	}

	/** 청취 연습 완료 — mo_app_code.tutorial_ema_completed_at 기록 */
	@Transactional
	public void completeTutorialEma(String code) {
		assertAppCodeExists(code);
		moAppCodeAuthMapper.markTutorialEmaCompletedAt(code);
	}

	/** 착용 가이드 완료 — mo_app_code.tutorial_guide_completed_at 기록 */
	@Transactional
	public void completeTutorialGuide(String code) {
		assertAppCodeExists(code);
		moAppCodeAuthMapper.markTutorialGuideCompletedAt(code);
	}

	private void assertAppCodeExists(String code) {
		if (moAppCodeAuthMapper.selectAppCodeIdByCode(code) == null) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}
	}

	public MobileLoginResponse reissue(MobileReissueRequest request) {
		if (request == null || request.getRefreshToken() == null || request.getRefreshToken().isBlank()) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		Map<String, Object> claims = tokenProvider.getClaimsFromToken(request.getRefreshToken().trim());
		MobileAppPrincipal principal = MobileAppPrincipal.builder()
				.code(claims.get("code").toString())
				.build();

		return issueTokens(principal);
	}

	@Transactional(readOnly = true)
	public List<MobileAccountSummaryResponse> getAccountSummaries(
			MobileAccountSummaryRequest request) {
		List<String> codes = extractCodesFromAccountList(request);
		if (codes.isEmpty()) {
			throw new CommonException(CommonExceptionCode.INVALID_TOKEN);
		}

		List<MoAppCodeAccountSummaryRow> rows =
				moAppCodeAuthMapper.selectAccountSummariesByCodes(codes);
		Map<String, MoAppCodeAccountSummaryRow> rowByCode = rows.stream()
				.collect(Collectors.toMap(MoAppCodeAccountSummaryRow::getCode, Function.identity()));

		return codes.stream()
				.map(rowByCode::get)
				.filter(row -> row != null)
				.map(row -> MobileAccountSummaryResponse.builder()
						.code(row.getCode())
						.customerName(row.getCustomerName())
						.centerName(row.getCenterName())
						.franchiseTel(row.getFranchiseTel())
						.tutorialEmaCompleted(row.isTutorialEmaCompleted())
						.tutorialGuideCompleted(row.isTutorialGuideCompleted())
						.termsAgreed(row.isTermsAgreed())
						.build())
				.collect(Collectors.toList());
	}

	/** accountList JWT에서 앱코드 추출 (입력 순서·중복 제거 유지) */
	private List<String> extractCodesFromAccountList(MobileAccountSummaryRequest request) {
		Set<String> codes = new LinkedHashSet<>();
		for (var item : request.getAccountList()) {
			Map<String, Object> claims = tokenProvider.getClaimsFromToken(item.getAccessToken().trim());
			Object code = claims.get("code");
			if (code == null || code.toString().isBlank()) {
				throw new CommonException(CommonExceptionCode.MISSING_CLAIMS);
			}
			codes.add(code.toString());
		}
		return new ArrayList<>(codes);
	}

	/** 활성 앱코드에 FCM 토큰 저장 — 네이티브에서 호출 */
	@Transactional
	public void saveFcmToken(FcmTokenSaveRequest request) {
		if (request.getCodes().isEmpty() || request.getFcmToken().isBlank()) {
			throw new CommonException(CommonExceptionCode.INVALID_REQUEST);
		}
		moAppCodeAuthMapper.updateFcmTokenBatch(request.getCodes(), request.getFcmToken());
	}

	private MobileLoginResponse issueTokens(MobileAppPrincipal principal) {
		String accessToken = tokenProvider.generateToken(principal, ACCESS_TOKEN_SECONDS);
		String refreshToken = tokenProvider.generateToken(principal, REFRESH_TOKEN_SECONDS);
		return MobileLoginResponse.builder()
				.code(principal.getCode())
				.accessToken(accessToken)
				.refreshToken(refreshToken)
				.build();
	}
}
