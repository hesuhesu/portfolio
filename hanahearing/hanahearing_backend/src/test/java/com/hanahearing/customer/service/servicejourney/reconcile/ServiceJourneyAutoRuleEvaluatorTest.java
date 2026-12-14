package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.domain.Audiogram;
import com.hanahearing.domain.Customer;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.Collections;
import java.util.Map;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

/** 서비스 여정 reconcile 규칙 — 단위 검증 */
class ServiceJourneyAutoRuleEvaluatorTest {

	private ServiceJourneyAutoRuleEvaluator evaluator;

	@BeforeEach
	void setUp() {
		evaluator = new ServiceJourneyAutoRuleEvaluator(mock(ServiceJourneyMapper.class));
	}

	@Test
	@DisplayName("미취소 ONSITE가 1건 이상이면 현장청음(카드생성)을 체크한다")
	void onsiteExperienceExists_trueWhenRemaining() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.existsOnsiteExperienceForCustomer(1L)).thenReturn(1);
		ServiceJourneyAutoRuleEvaluator local = new ServiceJourneyAutoRuleEvaluator(mapper);
		ServiceJourneyItemReconcileRow row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("ONSITE_EXPERIENCE_EXISTS");

		assertThat(local.evaluateItem(row, Map.of(), ctx(false))).isTrue();
	}

	@Test
	@DisplayName("미취소 ONSITE가 없으면 현장청음(카드생성)을 체크하지 않는다")
	void onsiteExperienceExists_falseWhenNone() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.existsOnsiteExperienceForCustomer(1L)).thenReturn(0);
		ServiceJourneyAutoRuleEvaluator local = new ServiceJourneyAutoRuleEvaluator(mapper);
		ServiceJourneyItemReconcileRow row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("ONSITE_EXPERIENCE_EXISTS");

		assertThat(local.evaluateItem(row, Map.of(), ctx(false))).isFalse();
	}

	@Test
	@DisplayName("고객 id가 없으면 현장청음 매퍼를 호출하지 않는다")
	void onsiteExperienceExists_falseWhenCustomerIdNull() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		ServiceJourneyAutoRuleEvaluator local = new ServiceJourneyAutoRuleEvaluator(mapper);
		ServiceJourneyItemReconcileRow row = onsiteRow();

		assertThat(local.evaluateItem(row, Map.of(), onsiteCtx(null, new ServiceJourneyDto(), null)))
				.isFalse();
		verify(mapper, never()).existsOnsiteExperienceForCustomer(org.mockito.ArgumentMatchers.any());
	}

	@Test
	@DisplayName("매퍼가 null이면 미체크이고, 컨텍스트의 고객 id를 그대로 넘긴다")
	void onsiteExperienceExists_falseWhenMapperReturnsNull() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.existsOnsiteExperienceForCustomer(77L)).thenReturn(null);
		ServiceJourneyAutoRuleEvaluator local = new ServiceJourneyAutoRuleEvaluator(mapper);

		assertThat(local.evaluateItem(onsiteRow(), Map.of(), onsiteCtx(77L, new ServiceJourneyDto(), null)))
				.isFalse();
		verify(mapper).existsOnsiteExperienceForCustomer(77L);
	}

	@Test
	@DisplayName("미취소 ONSITE가 2건이어도 체크한다")
	void onsiteExperienceExists_trueWhenMapperReturnsMoreThanOne() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.existsOnsiteExperienceForCustomer(77L)).thenReturn(2);
		ServiceJourneyAutoRuleEvaluator local = new ServiceJourneyAutoRuleEvaluator(mapper);

		assertThat(local.evaluateItem(onsiteRow(), Map.of(), onsiteCtx(77L, new ServiceJourneyDto(), null)))
				.isTrue();
	}

	@Test
	@DisplayName("여정·스텝6이 완료돼 있어도 현장청음 건수만 본다")
	void onsiteExperienceExists_ignoresJourneyAndStepCompletion() {
		ServiceJourneyDto journey = new ServiceJourneyDto();
		journey.setCompletedAt(LocalDateTime.of(2026, 10, 1, 0, 0));
		ServiceJourneyStepDto step6 = new ServiceJourneyStepDto();
		step6.setCompletedAt(LocalDateTime.of(2026, 10, 1, 0, 0));
		step6.setContextId(999L);

		ServiceJourneyMapper present = mock(ServiceJourneyMapper.class);
		when(present.existsOnsiteExperienceForCustomer(77L)).thenReturn(1);
		ServiceJourneyAutoRuleEvaluator whenPresent = new ServiceJourneyAutoRuleEvaluator(present);
		assertThat(whenPresent.evaluateItem(onsiteRow(), Map.of(), onsiteCtx(77L, journey, step6))).isTrue();
		verify(present).existsOnsiteExperienceForCustomer(77L);
		verify(present, never()).existsExperienceForCustomer(77L, 999L);

		ServiceJourneyMapper absent = mock(ServiceJourneyMapper.class);
		when(absent.existsOnsiteExperienceForCustomer(77L)).thenReturn(0);
		ServiceJourneyAutoRuleEvaluator whenAbsent = new ServiceJourneyAutoRuleEvaluator(absent);
		assertThat(whenAbsent.evaluateItem(onsiteRow(), Map.of(), onsiteCtx(77L, journey, step6))).isFalse();
	}

	private ServiceJourneyItemReconcileRow onsiteRow() {
		ServiceJourneyItemReconcileRow row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("ONSITE_EXPERIENCE_EXISTS");
		return row;
	}

	/** 현장청음 규칙 평가용. 고객 id·여정·스텝6만 바꾸고 나머지는 비운다 */
	private ServiceJourneyReconcileDomainContext onsiteCtx(
			Long customerId, ServiceJourneyDto journey, ServiceJourneyStepDto step6) {
		return ServiceJourneyReconcileDomainContext.of(
				customerId,
				journey,
				step6,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false);
	}

	private ServiceJourneyReconcileDomainContext ctx(boolean newConsultSms) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				newConsultSms,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false);
	}

	private ServiceJourneyReconcileDomainContext ctxPhoneSms(boolean phoneSms) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				phoneSms,
				false,
				false,
				false,
				false,
				false);
	}

	private ServiceJourneyReconcileDomainContext ctxKaphab(boolean complete) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				complete,
				false,
				false,
				false,
				false);
	}

	private ServiceJourneyReconcileDomainContext ctxKIoiHa(boolean complete) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				complete,
				false,
				false,
				false);
	}

	/**
	 * K-APHAB 부록: 스텝8 완료·스텝11(post) 완료 플래그만 조정.
	 * Evaluator는 K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE를
	 * ctx.kAphabBenefitProfileStep11PostComplete()로 평가한다.
	 */
	private ServiceJourneyReconcileDomainContext ctxBenefitProfileFlags(
			boolean step8Complete, boolean post11Complete) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				step8Complete,
				post11Complete,
				false);
	}

	/** 24문항 부록 스텝8 완료 플래그만 바꿔 규칙 평가 */
	private ServiceJourneyReconcileDomainContext ctxKAphabBenefitProfile(boolean complete) {
		return ctxBenefitProfileFlags(complete, false);
	}

	/** 스텝8 하나케어앱 OTP: 발급+로그인 성공(used_at) 이력 존재 플래그만 조정 */
	private ServiceJourneyReconcileDomainContext ctxHanacareOtp(boolean exists) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				exists);
	}

	/**
	 * 스텝8 Trial 인증: 연습 EMA · 첫 착용 가이드 · OTP 세 플래그만 조정.
	 * 평가 규칙은 세 조건 AND.
	 */
	private ServiceJourneyReconcileDomainContext ctxHanacareTrialGuide(
			boolean practiceEmaComplete, boolean tutorialGuideCompleted, boolean otpLoginExists) {
		return new ServiceJourneyReconcileDomainContext(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				otpLoginExists,
				true,
				false,
				false,
				false,
				practiceEmaComplete,
				tutorialGuideCompleted);
	}

	/** 「하나케어 앱 사용 기록」 EMA 싱크 판정용 — 여정 id만 채운다. 체크 상태는 매퍼가 조회한다 */
	private ServiceJourneyReconcileDomainContext ctxWithJourney(long serviceJourneyId) {
		ServiceJourneyDto journey = new ServiceJourneyDto();
		journey.setServiceJourneyId(serviceJourneyId);
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				journey,
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false);
	}

	/** Loader가 계산한 「최신 기준 1년 내 검사 2건 이상」 플래그만 Evaluator에 전달됨 */
	private ServiceJourneyReconcileDomainContext ctxAudiogramTwoWithinYear(boolean satisfied) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				null,
				satisfied,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false);
	}

	private ServiceJourneyReconcileDomainContext ctxReservePurposes(Set<Integer> purposes) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				purposes,
				null,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false);
	}

	@Test
	@DisplayName("RESERVE_PURPOSE_EXISTS — activeReservePurposes에 rule_param_int 포함 시 true")
	void reservePurposeExists_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("RESERVE_PURPOSE_EXISTS");
		row.setRuleParamInt(4);
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxReservePurposes(Set.of(4, 9))))
				.isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxReservePurposes(Set.of(5))))
				.isFalse();
		row.setRuleParamInt(11);
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxReservePurposes(Set.of(11))))
				.isTrue();
		row.setRuleParamInt(null);
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxReservePurposes(Set.of(4))))
				.isFalse();
	}

	@Test
	@DisplayName("NEW_CONSULT_RESERVE_SMS_RECORDED — Loader가 채운 플래그를 그대로 반영")
	void newConsultReserveSmsRecorded_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("NEW_CONSULT_RESERVE_SMS_RECORDED");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctx(true))).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctx(false))).isFalse();
	}

	@Test
	@DisplayName("CUSTOMER_PHONE_SMS_READY — 대표 휴대전화 저장+포맷(context 플래그)")
	void customerPhoneSmsReady_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("CUSTOMER_PHONE_SMS_READY");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxPhoneSms(true))).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxPhoneSms(false))).isFalse();
	}

	@Test
	@DisplayName("K_APHAB_FORM_A_STEP2_COMPLETE — context 플래그")
	void kAphabFormAStep2Complete_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("K_APHAB_FORM_A_STEP2_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxKaphab(true))).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxKaphab(false))).isFalse();
	}

	@Test
	@DisplayName("CUSTOMER_NAME_PRESENT — 고객 이름 비어 있지 않으면 true")
	void customerNamePresent() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("CUSTOMER_NAME_PRESENT");
		Customer c = new Customer();
		c.setName("홍길동");
		var ctx =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						new ServiceJourneyDto(),
						null,
						false,
						false,
						Collections.emptySet(),
						null,
						false,
						null,
						c,
						Collections.<ConsultationCardData>emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);
		assertThat(evaluator.evaluateItem(row, Map.of(), ctx)).isTrue();
		c.setName("  ");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctx)).isFalse();
	}

	@Test
	@DisplayName("K_IOI_HA_STEP12_COMPLETE — context 플래그")
	void kIoiHaStep12Complete_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("K_IOI_HA_STEP12_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxKIoiHa(true))).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxKIoiHa(false))).isFalse();
	}

	@Test
	@DisplayName("K_APHAB_BENEFIT_PROFILE_STEP8_COMPLETE — context 플래그")
	void kAphabBenefitProfileStep8Complete_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("K_APHAB_BENEFIT_PROFILE_STEP8_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxKAphabBenefitProfile(true)))
				.isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxKAphabBenefitProfile(false)))
				.isFalse();
	}

	@Test
	@DisplayName("K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE — context 플래그")
	void kAphabBenefitProfileStep11PostComplete_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxBenefitProfileFlags(true, true)))
				.isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxBenefitProfileFlags(true, false)))
				.isFalse();
	}

	@Test
	@DisplayName(
			"K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE — 스텝8 미완료여도 post 플래그만으로 true (Loader 분리 플래그)")
	void kAphabBenefitProfileStep11PostComplete_independentOfStep8() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxBenefitProfileFlags(false, true)))
				.isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxBenefitProfileFlags(false, false)))
				.isFalse();
	}

	@Test
	@DisplayName("HANACARE_APP_OTP_LOGIN_EXISTS — OTP 발급+로그인 성공 이력 플래그를 그대로 반영")
	void hanacareAppOtpLoginExists_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("HANACARE_APP_OTP_LOGIN_EXISTS");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxHanacareOtp(true))).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxHanacareOtp(false))).isFalse();
	}

	@Test
	@DisplayName("HANACARE_APP_USAGE_RECORD_SYNC — 스텝9 하나케어 앱 사용 기록 체크 상태를 그대로 따른다")
	void hanacareAppUsageRecordSync_followsUsageRecordItem() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.selectHanacareAppUsageRecordChecked(1L)).thenReturn(true, false);
		ServiceJourneyAutoRuleEvaluator local = new ServiceJourneyAutoRuleEvaluator(mapper);
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType(ServiceJourneyAutoRuleEvaluator.RULE_HANACARE_APP_USAGE_SYNC);

		assertThat(local.evaluateItem(row, Map.of(), ctxWithJourney(1L))).isTrue();
		assertThat(local.evaluateItem(row, Map.of(), ctxWithJourney(1L))).isFalse();
	}

	@Test
	@DisplayName("HANACARE_APP_USAGE_RECORD_SYNC — 스텝9 항목이 없으면 판정 보류(null)")
	void hanacareAppUsageRecordSync_nullWhenUsageRecordMissing() {
		ServiceJourneyMapper mapper = mock(ServiceJourneyMapper.class);
		when(mapper.selectHanacareAppUsageRecordChecked(1L)).thenReturn(null);
		ServiceJourneyAutoRuleEvaluator local = new ServiceJourneyAutoRuleEvaluator(mapper);
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType(ServiceJourneyAutoRuleEvaluator.RULE_HANACARE_APP_USAGE_SYNC);

		assertThat(local.evaluateItem(row, Map.of(), ctxWithJourney(1L))).isNull();
	}

	@Test
	@DisplayName("HANACARE_APP_TRIAL_GUIDE_COMPLETE — 연습 EMA·가이드·OTP 세 조건 모두 충족 시 true")
	void hanacareAppTrialGuideComplete_allThreeTrue() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("HANACARE_APP_TRIAL_GUIDE_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxHanacareTrialGuide(true, true, true)))
				.isTrue();
	}

	@Test
	@DisplayName("HANACARE_APP_TRIAL_GUIDE_COMPLETE — 연습 EMA 미완료면 false")
	void hanacareAppTrialGuideComplete_missingPracticeEma() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("HANACARE_APP_TRIAL_GUIDE_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxHanacareTrialGuide(false, true, true)))
				.isFalse();
	}

	@Test
	@DisplayName("HANACARE_APP_TRIAL_GUIDE_COMPLETE — 첫 착용 가이드 미완료면 false")
	void hanacareAppTrialGuideComplete_missingTutorialGuide() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("HANACARE_APP_TRIAL_GUIDE_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxHanacareTrialGuide(true, false, true)))
				.isFalse();
	}

	@Test
	@DisplayName("HANACARE_APP_TRIAL_GUIDE_COMPLETE — OTP 미완료면 false")
	void hanacareAppTrialGuideComplete_missingOtp() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("HANACARE_APP_TRIAL_GUIDE_COMPLETE");
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxHanacareTrialGuide(true, true, false)))
				.isFalse();
	}

	@Test
	@DisplayName(
			"FILE_MIN_COUNT — journeyStepId:templateItemId 로 집계, rule_param_int 이상이면 true(스텝9 첨부 등)")
	void fileMinCount_countsAttachmentsPerTemplateKey() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("FILE_MIN_COUNT");
		row.setJourneyStepId(555L);
		row.setTemplateItemId(999L);
		row.setRuleParamInt(2);

		String key = "555:999";
		assertThat(evaluator.evaluateItem(row, Map.of(key, 1), ctx(false)))
				.isFalse();
		assertThat(evaluator.evaluateItem(row, Map.of(key, 2), ctx(false)))
				.isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(key, 5), ctx(false)))
				.isTrue();
	}

	@Test
	@DisplayName("FILE_MIN_COUNT — rule_param_int 없으면 최소 1건(기본)")
	void fileMinCount_defaultsToOneWhenRuleParamIntNull() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("FILE_MIN_COUNT");
		row.setJourneyStepId(10L);
		row.setTemplateItemId(20L);
		row.setRuleParamInt(null);

		String key = "10:20";
		assertThat(evaluator.evaluateItem(row, Map.of(key, 0), ctx(false)))
				.isFalse();
		assertThat(evaluator.evaluateItem(row, Map.of(key, 1), ctx(false)))
				.isTrue();
	}

	@Test
	@DisplayName(
			"AUDIOGRAM_AT_LEAST_TWO_WITHIN_ONE_YEAR_FROM_LATEST — Loader가 채운 플래그를 그대로 반영")
	void audiogramAtLeastTwoWithinOneYear_reflectsContext() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("AUDIOGRAM_AT_LEAST_TWO_WITHIN_ONE_YEAR_FROM_LATEST");

		assertThat(evaluator.evaluateItem(row, Map.of(), ctxAudiogramTwoWithinYear(true)))
				.isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), ctxAudiogramTwoWithinYear(false)))
				.isFalse();
	}

	@Test
	@DisplayName("착용 후 WRS Score가 1칸이라도 입력되면 FF 점 수와 무관하게 체크한다 (0 입력 포함)")
	void ffAidedRule_trueWhenAnyWrsScoreEntered() {
		Audiogram audio = Audiogram.builder().rAidedWrsSpeechScore(0.0).build();

		assertThat(evaluator.evaluateItem(ffAidedRow(), Map.of(), ctxAudio(audio))).isTrue();
	}

	@Test
	@DisplayName("착용 후 WRS·WRS in Noise Score가 하나도 없으면 Lv·SRS만 입력돼 있어도 체크하지 않는다")
	void ffAidedRule_falseWhenNoWrsScoreEntered() {
		Audiogram audio =
				Audiogram.builder()
						.rFf("0,35,40,,,,,,,,")
						.rAidedWrsSpeechLv(50.0)
						.lAidedWrsSpeechLv(50.0)
						.rAidedSrs(20.0)
						.build();

		assertThat(evaluator.evaluateItem(ffAidedRow(), Map.of(), ctxAudio(audio))).isFalse();
	}

	private ServiceJourneyItemReconcileRow ffAidedRow() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("AUDIOGRAM_FF_AIDED_RULE");
		return row;
	}

	/** FF Aided 규칙 평가용. 기본 audiogram만 바꾸고 나머지는 비운다 */
	private ServiceJourneyReconcileDomainContext ctxAudio(Audiogram audio) {
		return ServiceJourneyReconcileDomainContext.of(
				1L,
				new ServiceJourneyDto(),
				null,
				false,
				false,
				Collections.emptySet(),
				audio,
				false,
				null,
				null,
				Collections.<ConsultationCardData>emptyList(),
				false,
				null,
				null,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false,
				false);
	}

	@Test
	@DisplayName("STEP7_SIGNED_DOCS_BY_CONTEXT — SALE 앵커·인도 서명만 있으면 true")
	void step7SignedDocs_saleAnchorDeliveryOnly() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("STEP7_SIGNED_DOCS_BY_CONTEXT");

		var journey = new ServiceJourneyDto();
		journey.setSaleId(10L);

		var deliveryOnly =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						true,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);
		var noDelivery =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);

		assertThat(evaluator.evaluateItem(row, Map.of(), deliveryOnly)).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), noDelivery)).isFalse();
	}

	@Test
	@DisplayName("STEP7_SIGNED_DOCS_BY_CONTEXT — 전환 체험 DELIVER 서명이면 true")
	void step7SignedDocs_convertedExperienceDeliver_true() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("STEP7_SIGNED_DOCS_BY_CONTEXT");

		var journey = new ServiceJourneyDto();
		journey.setSaleId(null);
		journey.setExperienceId(20L);

		// of()는 체험 DELIVER 서명을 고객 단위 anyStep7Signed 로 본다 (운영은 existsAny SQL)
		var experienceDeliveryOnly =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						true,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);

		assertThat(evaluator.evaluateItem(row, Map.of(), experienceDeliveryOnly)).isTrue();
	}

	@Test
	@DisplayName("STEP7_DOCS_DELIVERED_BY_CONTEXT — SALE 앵커·PDF 둘 다 출력 시 true")
	void step7DocsDelivered_saleAnchorBothPdfs() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("STEP7_DOCS_DELIVERED_BY_CONTEXT");

		var journey = new ServiceJourneyDto();
		journey.setSaleId(10L);

		var bothPrinted =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						true,
						false,
						false,
						false,
						false,
						false,
						false,
						false);
		var contractOnly =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);

		assertThat(evaluator.evaluateItem(row, Map.of(), bothPrinted)).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), contractOnly)).isFalse();
	}

	@Test
	@DisplayName("STEP7_DOCS_DELIVERED_BY_CONTEXT — 전환 체험 PDF 둘 다면 true")
	void step7DocsDelivered_convertedExperiencePdfs_true() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("STEP7_DOCS_DELIVERED_BY_CONTEXT");

		var journey = new ServiceJourneyDto();
		journey.setExperienceId(20L);

		// of()는 체험 PDF 둘 다를 고객 단위 anyStep7DocsDelivered 로 본다 (운영은 existsAny SQL)
		var experienceBothPrinted =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						true,
						false,
						false,
						false,
						false,
						false,
						false);

		assertThat(evaluator.evaluateItem(row, Map.of(), experienceBothPrinted)).isTrue();
	}

	@Test
	@DisplayName("PAYMENT_COMPLETED_BY_CONTEXT — 전환 체험 sale_at 있으면 true (서명·전달은 sale_at 만으로 false)")
	void paymentCompleted_convertedExperienceSaleAt_true() {
		var paymentRow = new ServiceJourneyItemReconcileRow();
		paymentRow.setRuleType("PAYMENT_COMPLETED_BY_CONTEXT");
		var signedRow = new ServiceJourneyItemReconcileRow();
		signedRow.setRuleType("STEP7_SIGNED_DOCS_BY_CONTEXT");
		var docsRow = new ServiceJourneyItemReconcileRow();
		docsRow.setRuleType("STEP7_DOCS_DELIVERED_BY_CONTEXT");

		var journey = new ServiceJourneyDto();
		journey.setExperienceId(20L);

		// 판매 PAID 없음 + 전환 체험 sale_at 만. 결제만 충족하고 서명·전달에는 sale_at 를 OR 하지 않는다.
		var convertedSaleAtOnly =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						LocalDateTime.of(2026, 4, 1, 0, 0),
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);

		assertThat(evaluator.evaluateItem(paymentRow, Map.of(), convertedSaleAtOnly)).isTrue();
		assertThat(evaluator.evaluateItem(signedRow, Map.of(), convertedSaleAtOnly)).isFalse();
		assertThat(evaluator.evaluateItem(docsRow, Map.of(), convertedSaleAtOnly)).isFalse();
	}

	@Test
	@DisplayName("PAYMENT_COMPLETED_BY_CONTEXT — 판매 PAID면 true")
	void paymentCompleted_salePaid_true() {
		var row = new ServiceJourneyItemReconcileRow();
		row.setRuleType("PAYMENT_COMPLETED_BY_CONTEXT");

		var journey = new ServiceJourneyDto();
		journey.setSaleId(10L);

		var paid =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						"PAID",
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);
		var unpaid =
				ServiceJourneyReconcileDomainContext.of(
						1L,
						journey,
						null,
						false,
						false,
						null,
						null,
						false,
						null,
						null,
						Collections.emptyList(),
						false,
						null,
						null,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false,
						false);

		assertThat(evaluator.evaluateItem(row, Map.of(), paid)).isTrue();
		assertThat(evaluator.evaluateItem(row, Map.of(), unpaid)).isFalse();
	}
}
