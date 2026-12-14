package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyItemReconcileRow;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.domain.Audiogram;
import com.hanahearing.domain.Customer;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Stream;

/**
 * 템플릿 {@code rule_type}·{@code rule_param_int}만 보고 “AUTO로 체크해야 하는지”를 계산. DB 쓰기 없음.
 * <p>스텝1 CID·전화상담 기록은 MANUAL_ONLY — 현 스키마에서 자동 판정 없음.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyAutoRuleEvaluator {

	private static final int MIN_AC_POINTS_PER_SIDE = 3;
	private static final int MIN_BC_POINTS_PER_SIDE = 3;
	private static final double DEFAULT_WRS_SRS_THRESHOLD = 20.0;
	private static final int DEFAULT_FILE_MIN_COUNT = 1;
	/** 스텝10·11·12 EMA 싱크 규칙 — 스텝9 「하나케어 앱 사용 기록」 체크 상태를 그대로 따른다 */
	public static final String RULE_HANACARE_APP_USAGE_SYNC = "HANACARE_APP_USAGE_RECORD_SYNC";

	private final ServiceJourneyMapper serviceJourneyMapper;

	/**
	 * reconcile 한 항목에 대해 자동 체크 여부만 계산 (DB 저장 없음).
	 *
	 * @return 자동 판단 안 함 {@code null}, 체크해야 하면 {@code true}, 해제해야 하면 {@code false}
	 */
	public Boolean evaluateItem(
			ServiceJourneyItemReconcileRow row,
			Map<String, Integer> attachmentByKey,
			ServiceJourneyReconcileDomainContext ctx) {
		String type = row.getRuleType();
		if (type == null || type.isBlank()) {
			return null;
		}
		type = type.trim();
		// 수동 전용·아직 reconcile에 안 넣은 타입은 AUTO 판단 제외
		if ("MANUAL_ONLY".equals(type)) {
			return null;
		}
		if ("MONTHS_FROM_SALE".equals(type)) {
			return null;
		}

		try {
			// rule_type ↔ 체크리스트: V202604100002__seed_service_journey_checklist_template.sql
			return switch (type) {
				// --- 스텝1 ---
				// 전화/앱 예약 접수
				case "RESERVE_EXISTS" -> ctx.reserveExists();
				// 신규상담 수동/자동 문자 발송
				case "NEW_CONSULT_RESERVE_SMS_RECORDED" -> ctx.newConsultReserveSmsRecorded();
				// 내원 확인(방문확인)
				case "RESERVE_VISIT_CONFIRMED" -> ctx.reserveVisitConfirmed();
				// 스텝8~11 예약 목적별 존재 — rule_param_int = purpose 코드
				case "RESERVE_PURPOSE_EXISTS" -> reservePurposeExists(row, ctx);

				// --- 스텝8 ---
				// 하나케어앱 OTP 설정 — OTP 발급 + 로그인 성공(used_at) 이력 1건 이상
				case "HANACARE_APP_OTP_LOGIN_EXISTS" -> ctx.hanacareAppOtpLoginExists();
				// 하나케어(본인/보호자) 앱 활성화 및 Trial(EMA, 첫 착용 가이드) 인증
				// 연습 EMA 1회 완료 AND 첫 착용 가이드 완료 AND OTP 입력 완료 (셋 다 필수)
				case "HANACARE_APP_TRIAL_GUIDE_COMPLETE" -> hanacareAppTrialGuideComplete(ctx);

				// --- 스텝10·11·12 (EMA 싱크) ---
				// 「하나케어 앱 사용 기록」(스텝9) 체크 상태를 따른다 — 자동 발동은 HanacareAppUsageAutoCheckService
				case RULE_HANACARE_APP_USAGE_SYNC -> hanacareAppUsageRecordChecked(ctx);

				// --- 스텝10 ---
				// 착용 전후 청취 향상 평가(FF) — FF Aided + 착용 후 어음 표 입력 여부
				case "AUDIOGRAM_FF_AIDED_RULE" -> ffAidedRule(ctx.audio());

				// --- 스텝2 ---
				// 개인정보동의
				case "CUSTOMER_TERMS_AGREED" -> ctx.terms() != null && ctx.terms().getAgreedAt() != null;
				// 고객정보등록 - 성함
				case "CUSTOMER_NAME_PRESENT" -> customerNamePresent(ctx.customer());
				// 고객정보등록 - 구분
				case "CUSTOMER_TYPE_PRESENT" -> customerTypePresent(ctx.customer());
				// 고객정보등록 - 생년월일
				case "CUSTOMER_BIRTH_PRESENT" -> customerBirthPresent(ctx.customer());
				// 고객정보등록 - 성별
				case "CUSTOMER_GENDER_PRESENT" -> customerGenderPresent(ctx.customer());
				// 고객정보등록 - 장애정도
				case "CUSTOMER_DISABILITY_PRESENT" -> customerDisabilityPresent(ctx.customer());
				// 고객정보등록 - 담당자
				case "CUSTOMER_CHARGE_USER_PRESENT" -> customerChargeUserPresent(ctx.customer());
				// 고객정보등록 - 연락처 (대표 휴대전화 저장 + 휴대폰 포맷)
				case "CUSTOMER_PHONE_SMS_READY" -> ctx.customerPhoneSmsReady();
				// K-APHAB baseline (Form A)
				case "K_APHAB_FORM_A_STEP2_COMPLETE" -> ctx.kAphabFormAStep2Complete();
				// K-APHAB 부록: 초기상담+미착용 24문항(step8)
				case "K_APHAB_BENEFIT_PROFILE_STEP8_COMPLETE" -> ctx.kAphabBenefitProfileStep8Complete();
				// K-APHAB post: 미착용+착용 48칸(step11)
				case "K_APHAB_BENEFIT_PROFILE_STEP11_POST_COMPLETE" ->
						ctx.kAphabBenefitProfileStep11PostComplete();
				// K-IOI-HA (최종 만족도·사용결과)
				case "K_IOI_HA_STEP12_COMPLETE" -> ctx.kIoiHaStep12Complete();
				// 시드에 없음 — Mapper isCustomerProfileComplete 등으로 계산된 프로필 완성 여부
				case "CUSTOMER_PROFILE_COMPLETE" -> ctx.profileComplete();

				// --- 스텝3 ---
				// 기도 청력검사
				case "AUDIOGRAM_EXISTS" -> acBothSidesEnough(ctx.audio());
				// 골도 청력검사
				case "AUDIOGRAM_BC_PRESENT" -> bcBothSidesEnough(ctx.audio());
				// 기도 청력 차폐검사 및 참고사항 입력
				case "AUDIOGRAM_AC_MASKING_PTA_GAP" ->
						ServiceJourneyAudiogramRuleSupport.acMaskingPtaGapSatisfied(
								ctx.audio(), ServiceJourneyAudiogramRuleSupport.PTA_INTER_EAR_GAP_DB);
				// 골도 청력 차폐검사
				case "AUDIOGRAM_BC_MASKING_OR_REMARK" ->
						ServiceJourneyAudiogramRuleSupport.bcMaskingOrRemark(ctx.audio());
				// 이경검사
				case "OTOSCOPY" -> checkOtoscopy(ctx.customerId());

				// --- 스텝4 ---
				// SRT 검사
				case "AUDIOGRAM_SRT_BOTH" -> srtBoth(ctx.audio());
				// MCL 검사
				case "AUDIOGRAM_MCL_BOTH" -> mclBoth(ctx.audio());
				// UCL 검사
				case "AUDIOGRAM_UCL_BOTH" -> uclBoth(ctx.audio());
				// WRS 검사 (rule_param_int=임계 dB, 기본 20)
				case "AUDIOGRAM_WRS_RULE" ->
						ServiceJourneyAudiogramRuleSupport.wrsRuleSatisfied(
								ctx.audio(), wrsSrsThreshold(row));
				// SRS 검사
				case "AUDIOGRAM_SRS_RULE" ->
						ServiceJourneyAudiogramRuleSupport.srsRuleSatisfied(
								ctx.audio(), wrsSrsThreshold(row));

				// --- 스텝5 ---
				// CARP 입력
				case "CONSULTATION_CARP_PRESENT" -> carpPresent(ctx.consultations());

				// --- 스텝6 ---
				// 청음(A-B/HAF360) 완료
				case "EXPERIENCE_EXISTS" -> experienceRule(ctx);
				// 현장청음(카드생성) — 미취소 ONSITE 체험 1건 이상
				case "ONSITE_EXPERIENCE_EXISTS" -> onsiteExperienceExists(ctx);

				// --- 스텝7 (고객 단위 — 대표설정 앵커 불필요) ---
				// 급여 대상 여부 확인
				case "BENEFICIARY_OR_PTA_CONDITION" -> beneficiaryOrPta(ctx.customer());
				// 체험 개시 — 기간+계약금(체험 없으면 해당없음 true)
				case "EXPERIENCE_START_READY" -> ctx.experienceStartReady();
				// 결제 완료 — 고객 단위. 판매 PAID 또는 미취소 전환 체험 sale_at (paid_at·customer.type 아님)
				case "PAYMENT_COMPLETED_BY_CONTEXT" -> paymentDone(ctx);
				// 계약서·인도 서명 — 고객 단위. 판매 서명 또는 전환 체험 DELIVER 파일 (sale_at 단독 아님)
				case "STEP7_SIGNED_DOCS_BY_CONTEXT" -> step7SignedDocs(ctx);
				// 계약서·인도 PDF 전달 — 고객 단위. 판매 또는 전환 체험 PDF 둘 다 (sale_at 단독 아님)
				case "STEP7_DOCS_DELIVERED_BY_CONTEXT" -> step7DocsDelivered(ctx);
				// 서류/동의 서명 확인 (고객 파일 존재)
				case "REQUIRED_DOCUMENTS_ATTACHED" -> ctx.hasCustomerFile();

				// --- 스텝11 ---
				// 점검 자료 파일 업로드
				case "FILE_MIN_COUNT" -> fileMinCount(row, attachmentByKey, fileMinParam(row));

				// --- 스텝12 ---
				// 연 2회 순음+어음 검사: 최신 검사 기준 과거 1년 내 다른 검사 + 최소 2건
				case "AUDIOGRAM_AT_LEAST_TWO_WITHIN_ONE_YEAR_FROM_LATEST" ->
						ctx.audiogramAtLeastTwoWithinOneYear();
				// 6개월 주기 정기 청력검사 SMS 발송 — 정기관리 예약 또는 방문상담/정기관리 상담
				case "SEMIANNUAL_HEARING_TEST_SMS" ->
						semiannualHearingTestSmsSatisfied(ctx);

				default -> {
					log.debug("service_journey reconcile: unknown rule type {}", type);
					yield null;
				}
			};
		} catch (Exception e) {
			log.warn("service_journey reconcile: rule evaluation failed type={}", type, e);
			return null;
		}
	}

	/** WRS/SRS 규칙의 어음 점수 기준(dB) — 템플릿에 없으면 기본 20 */
	private static double wrsSrsThreshold(ServiceJourneyItemReconcileRow row) {
		Integer p = row.getRuleParamInt();
		return p != null ? p.doubleValue() : DEFAULT_WRS_SRS_THRESHOLD;
	}

	/** FILE_MIN_COUNT의 최소 장수 — 템플릿에 없거나 0 이하면 기본 1 */
	private static int fileMinParam(ServiceJourneyItemReconcileRow row) {
		Integer p = row.getRuleParamInt();
		return p != null && p > 0 ? p : DEFAULT_FILE_MIN_COUNT;
	}

	/**
	 * 스텝10·11·12 EMA 싱크 — 같은 여정의 스텝9 「하나케어 앱 사용 기록」 체크 상태.
	 * 항목이 없으면 null(판정 보류 → reconcile 이 건드리지 않음).
	 */
	private Boolean hanacareAppUsageRecordChecked(ServiceJourneyReconcileDomainContext ctx) {
		return serviceJourneyMapper.selectHanacareAppUsageRecordChecked(
				ctx.journey().getServiceJourneyId());
	}

	/** 스텝3「기도 청력검사」— AUDIOGRAM_EXISTS · 좌우 각 최소 포인트 수 */
	private boolean acBothSidesEnough(Audiogram a) {
		if (a == null) {
			return false;
		}
		return bothSidesEnough(
				a.getRClick(),
				a.getLClick(),
				a.getRClickMasking(),
				a.getLClickMasking(),
				MIN_AC_POINTS_PER_SIDE);
	}

	/** 스텝3「골도 청력검사」— AUDIOGRAM_BC_PRESENT */
	private boolean bcBothSidesEnough(Audiogram a) {
		if (a == null) {
			return false;
		}
		return bothSidesEnough(
				a.getRShiftClick(),
				a.getLShiftClick(),
				a.getRShiftClickMasking(),
				a.getLShiftClickMasking(),
				MIN_BC_POINTS_PER_SIDE);
	}

	private boolean bothSidesEnough(
			String right, String left, String rightMasking, String leftMasking, int min) {
		int r =
				Math.max(
						ServiceJourneyAudiogramRuleSupport.countNumericPoints(right),
						ServiceJourneyAudiogramRuleSupport.countNumericPoints(rightMasking));
		int l =
				Math.max(
						ServiceJourneyAudiogramRuleSupport.countNumericPoints(left),
						ServiceJourneyAudiogramRuleSupport.countNumericPoints(leftMasking));
		return r >= min && l >= min;
	}

	/** 스텝4「SRT 검사」— AUDIOGRAM_SRT_BOTH */
	private boolean srtBoth(Audiogram a) {
		if (a == null) {
			return false;
		}
		return a.getRSrt() > 0 && a.getLSrt() > 0;
	}

	/** 스텝4「MCL 검사」— AUDIOGRAM_MCL_BOTH */
	private boolean mclBoth(Audiogram a) {
		if (a == null) {
			return false;
		}
		return a.getRMcl() > 0 && a.getLMcl() > 0;
	}

	/** 스텝4「UCL 검사」— AUDIOGRAM_UCL_BOTH */
	private boolean uclBoth(Audiogram a) {
		if (a == null) {
			return false;
		}
		return a.getRUcl() > 0 && a.getLUcl() > 0;
	}

	/** 스텝10「착용 전후 청취 향상 평가(FF)」— AUDIOGRAM_FF_AIDED_RULE · 기본 audiogram 1건 기준 */
	private boolean ffAidedRule(Audiogram a) {
		if (a == null) {
			return false;
		}
		// 착용 후 WRS(단음절)·WRS in Noise의 Score 6칸(Rt·Lt·Au) 중 1칸이라도 입력되면 통과 (0 입력 포함)
		return Stream.of(
						a.getRAidedWrsSpeechScore(),
						a.getRAidedWrsNoiseScore(),
						a.getLAidedWrsSpeechScore(),
						a.getLAidedWrsNoiseScore(),
						a.getAuAidedWrsSpeechScore(),
						a.getAuAidedWrsNoiseScore())
				.anyMatch(Objects::nonNull);
	}

	/** 스텝5「CARP 입력」— CONSULTATION_CARP_PRESENT · Complain/Action/Record/Plan 필수 */
	private boolean carpPresent(List<ConsultationCardData> list) {
		if (list == null || list.isEmpty()) {
			return false;
		}
		return list.stream()
				.anyMatch(
						c -> {
							String c1 = nz(c.getComplain());
							String a = nz(c.getAction());
							String r = nz(c.getRecord());
							String p = nz(c.getPlan());
							return c1.length() >= 1
									&& a.length() >= 1
									&& r.length() >= 1
									&& p.length() >= 1;
						});
	}

	/** null·공백만 있는 문자열을 빈 문자열로 통일 (필드 값 비었는지 볼 때 사용) */
	private String nz(String s) {
		return s == null ? "" : s.trim();
	}

	/** 스텝6「현장청음(카드생성)」— 고객의 미취소 ONSITE 체험 1건 이상 */
	private boolean onsiteExperienceExists(ServiceJourneyReconcileDomainContext ctx) {
		if (ctx.customerId() == null) {
			return false;
		}
		Integer exists = serviceJourneyMapper.existsOnsiteExperienceForCustomer(ctx.customerId());
		return exists != null && exists > 0;
	}

	/** 스텝6「청음(A-B/HAF360) 완료」— EXPERIENCE_EXISTS · 앵커 체험·스텝6 context·임의 체험 순 */
	private boolean experienceRule(ServiceJourneyReconcileDomainContext ctx) {
		if (ctx.journey().getExperienceId() != null) {
			return ctx.experienceForAnchor();
		}
		if (ctx.step6() != null && ctx.step6().getContextId() != null) {
			Integer ex =
					serviceJourneyMapper.existsExperienceForCustomer(
							ctx.customerId(), ctx.step6().getContextId());
			return ex != null && ex > 0;
		}
		return ctx.anyExperience();
	}

	/** 스텝7「급여 대상 여부 확인」— BENEFICIARY_OR_PTA_CONDITION */
	private boolean beneficiaryOrPta(Customer c) {
		if (c == null) {
			return false;
		}
		return Boolean.TRUE.equals(c.getIsBeneficiary());
	}

	/** 스텝7「결제 완료」— 고객 단위 existsAny(판매 PAID 또는 미취소 전환 체험 sale_at) */
	private boolean paymentDone(ServiceJourneyReconcileDomainContext ctx) {
		return ctx.anyPaymentCompleted();
	}

	/** 스텝7「계약서·인도 서명」— 고객 단위 existsAny(판매 서명 또는 전환 체험 DELIVER) */
	private boolean step7SignedDocs(ServiceJourneyReconcileDomainContext ctx) {
		return ctx.anyStep7Signed();
	}

	/** 스텝7「계약서·인도 전달」— 고객 단위 existsAny(판매 또는 전환 체험 PDF 둘 다) */
	private boolean step7DocsDelivered(ServiceJourneyReconcileDomainContext ctx) {
		return ctx.anyStep7DocsDelivered();
	}

	private boolean checkOtoscopy(Long customerId) {
		if (customerId == null) {
			return false;
		}

		Integer n = serviceJourneyMapper.existsCustomerOtoscopyImageFile(customerId);

		return n != null && n > 0;
	}

	/** 스텝11「점검 자료 파일 업로드」— FILE_MIN_COUNT · 템플릿 항목별 첨부 개수 */
	private boolean fileMinCount(
			ServiceJourneyItemReconcileRow row,
			Map<String, Integer> attachmentByKey,
			int min) {
		String key = row.getJourneyStepId() + ":" + row.getTemplateItemId();
		int n = attachmentByKey.getOrDefault(key, 0);
		return n >= min;
	}

	/**
	 * 스텝8「하나케어 Trial 인증」— HANACARE_APP_TRIAL_GUIDE_COMPLETE.
	 * 연습 EMA 1회 완료 · 첫 착용 가이드 완료 · OTP 로그인 성공을 모두 충족해야 true.
	 */
	private boolean hanacareAppTrialGuideComplete(ServiceJourneyReconcileDomainContext ctx) {
		return ctx.hanacarePracticeEmaComplete()
				&& ctx.hanacareTutorialGuideCompleted()
				&& ctx.hanacareAppOtpLoginExists();
	}

	/** RESERVE_PURPOSE_EXISTS — 고객 비취소 예약 중 rule_param_int purpose 1건 이상 */
	private boolean reservePurposeExists(
			ServiceJourneyItemReconcileRow row, ServiceJourneyReconcileDomainContext ctx) {
		Integer purposeCode = row.getRuleParamInt();
		if (purposeCode == null || ctx.activeReservePurposes() == null) {
			return false;
		}
		return ctx.activeReservePurposes().contains(purposeCode);
	}

	/**
	 * 스텝12「6개월 주기 정기 청력검사 SMS」— SEMIANNUAL_HEARING_TEST_SMS.
	 * 비취소 정기관리 예약(purpose=10) 1건 이상, 또는 방문상담+정기관리 상담 카드 1건 이상이면 통과(OR).
	 */
	private boolean semiannualHearingTestSmsSatisfied(ServiceJourneyReconcileDomainContext ctx) {
		Set<Integer> purposes = ctx.activeReservePurposes();
		boolean hasRegularCareReserve =
				purposes != null && !purposes.isEmpty() && purposes.contains(10);
		List<ConsultationCardData> list = ctx.consultations();
		boolean hasVisitRegularCareConsultation =
				list != null
						&& !list.isEmpty()
						&& list.stream()
								.anyMatch(
										c -> "방문상담".equals(nz(c.getType1()))
												&& "정기관리".equals(nz(c.getType2())));
		return hasRegularCareReserve || hasVisitRegularCareConsultation;
	}

	/** 스텝2「고객정보등록 - 성함」— CUSTOMER_NAME_PRESENT */
	private boolean customerNamePresent(Customer c) {
		return c != null && !nz(c.getName()).isEmpty();
	}

	/** 스텝2「고객정보등록 - 구분」— CUSTOMER_TYPE_PRESENT */
	private boolean customerTypePresent(Customer c) {
		return c != null && !nz(c.getType()).isEmpty();
	}

	/** 스텝2「고객정보등록 - 생년월일」— CUSTOMER_BIRTH_PRESENT */
	private boolean customerBirthPresent(Customer c) {
		return c != null && c.getBirth() != null;
	}

	/** 스텝2「고객정보등록 - 성별」— CUSTOMER_GENDER_PRESENT · 남/여만 인정(미선택 0·빈값 제외) */
	private boolean customerGenderPresent(Customer c) {
		if (c == null) {
			return false;
		}
		String g = nz(c.getGender());
		return switch (g) {
			case "1", "2" -> true;
			default -> false;
		};
	}

	/** 스텝2「고객정보등록 - 장애정도」— CUSTOMER_DISABILITY_PRESENT */
	private boolean customerDisabilityPresent(Customer c) {
		return c != null && !nz(c.getDisability()).isEmpty();
	}

	/** 스텝2「고객정보등록 - 담당자」— CUSTOMER_CHARGE_USER_PRESENT */
	private boolean customerChargeUserPresent(Customer c) {
		return c != null && c.getChargeUserId() != null;
	}
}
