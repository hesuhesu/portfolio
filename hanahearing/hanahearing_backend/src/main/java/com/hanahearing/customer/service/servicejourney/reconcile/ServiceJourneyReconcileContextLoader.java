package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.consultation.mapper.ConsultationMapper;
import com.hanahearing.customer.dto.middle.GetCustomerMiddleCardReq;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyAttachmentCountRow;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.customer.mapper.CustomerAudiogramMapper;
import com.hanahearing.customer.mapper.CustomerKIoiHaMapper;
import com.hanahearing.customer.mapper.CustomerKAphabBenefitProfileMapper;
import com.hanahearing.customer.mapper.CustomerKAphabFormAMapper;
import com.hanahearing.customer.mapper.CustomerMapper;
import com.hanahearing.customer.mapper.ServiceJourneyMapper;
import com.hanahearing.domain.Audiogram;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerTermsAgreement;
import com.hanahearing.sms.common.mapper.SmsMapper;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * reconcile 시점의 “외부 도메인 읽기”만 모은 컴포넌트. 규칙 판정(ServiceJourneyAutoRuleEvaluator)과
 * DB 루프(ServiceJourneyReconcileService) 사이의 입력 조립 역할.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class ServiceJourneyReconcileContextLoader {

	private final ServiceJourneyMapper serviceJourneyMapper;
	private final CustomerKAphabFormAMapper customerKAphabFormAMapper;
	private final CustomerKAphabBenefitProfileMapper customerKAphabBenefitProfileMapper;
	private final CustomerKIoiHaMapper customerKIoiHaMapper;
	private final CustomerMapper customerMapper;
	private final CustomerAudiogramMapper customerAudiogramMapper;
	private final ConsultationMapper consultationMapper;
	private final SmsMapper smsMapper;

	/**
	 * 첨부 키 맵·step6·도메인 컨텍스트를 한 경로로 구성 — reconcile 루프와 itemRulesDemandChecked가
	 * 공유
	 */
	public ServiceJourneyReconcileEvaluationSnapshot prepareEvaluationSnapshot(
			Long customerId, Long serviceJourneyId, ServiceJourneyDto head) {
		long totalStartedAt = System.nanoTime();
		long attachmentStartedAt = System.nanoTime();
		List<ServiceJourneyAttachmentCountRow> countRows =
				serviceJourneyMapper.selectAttachmentCountsForJourney(serviceJourneyId);
		long attachmentElapsedMs = elapsedMs(attachmentStartedAt);
		Map<String, Integer> attachmentByKey = new HashMap<>();
		for (ServiceJourneyAttachmentCountRow r : countRows) {
			// FILE_MIN_COUNT 규칙과 동일 키 — 템플릿 항목(스텝)별 첨부 개수
			attachmentByKey.put(r.getJourneyStepId() + ":" + r.getTemplateItemId(), r.getCnt());
		}

		long stepsStartedAt = System.nanoTime();
		List<ServiceJourneyStepDto> steps = serviceJourneyMapper.selectJourneySteps(serviceJourneyId);
		long stepsElapsedMs = elapsedMs(stepsStartedAt);
		// EXPERIENCE_EXISTS 등: 헤더에 experienceId가 없을 때 스텝6의 context_id로 체험 존재 여부 조회
		ServiceJourneyStepDto step6 =
				steps.stream()
						.filter(s -> s.getStepNo() != null && s.getStepNo() == 6)
						.findFirst()
						.orElse(null);

		long domainContextStartedAt = System.nanoTime();
		ServiceJourneyReconcileDomainContext domainContext =
				buildDomainContext(customerId, head, step6);
		long domainContextElapsedMs = elapsedMs(domainContextStartedAt);
		log.info(
				"[perf][reconcile][snapshot] customerId={} serviceJourneyId={} attachmentCountMs={} stepsMs={} domainContextMs={} totalMs={} attachmentCountRows={} steps={}",
				customerId,
				serviceJourneyId,
				attachmentElapsedMs,
				stepsElapsedMs,
				domainContextElapsedMs,
				elapsedMs(totalStartedAt),
				countRows.size(),
				steps.size());
		return new ServiceJourneyReconcileEvaluationSnapshot(attachmentByKey, domainContext);
	}

	/** 예약·상담 카드는 고객 상세 중간 카드와 같은 탭(0) 기준으로 맞춤 */
	private ServiceJourneyReconcileDomainContext buildDomainContext(
			Long customerId, ServiceJourneyDto journey, ServiceJourneyStepDto step6) {
		long totalStartedAt = System.nanoTime();
		ReserveStatus reserveStatus = loadReserveStatus(customerId);
		AudiogramStatus audiogramStatus = loadAudiogramStatus(customerId);
		CustomerBaseStatus customerBaseStatus = loadCustomerBaseStatus(customerId);
		ConsultationStatus consultationStatus = loadConsultationStatus(customerId);
		ProfileStatus profileStatus = loadProfileStatus(customerId, journey);
		AnchorStatus anchorStatus = loadAnchorStatus(customerId, journey);
		FileSignatureStatus fileSignatureStatus = loadFileSignatureStatus(customerId, journey);
		SmsSurveyStatus smsSurveyStatus = loadSmsSurveyStatus(customerId);
		// 스텝8 하나케어앱 OTP: 발급+로그인 성공 이력 존재 여부(mo_app_code_otp_history.used_at)
		Integer hanacareAppOtp = serviceJourneyMapper.existsHanacareAppOtpLoginForCustomer(customerId);
		boolean hanacareAppOtpLoginExists = hanacareAppOtp != null && hanacareAppOtp > 0;
		// 스텝7 — 대표설정 없이 고객 단위. 결제·서명·전달은 판매카드만(체험 제외)
		Integer expStartReady = serviceJourneyMapper.isExperienceStartReadyForCustomer(customerId);
		boolean experienceStartReady = expStartReady == null || expStartReady > 0;
		Integer anyPaidSale = serviceJourneyMapper.existsAnyPaidSaleForCustomer(customerId);
		boolean anyPaymentCompleted = anyPaidSale != null && anyPaidSale > 0;
		Integer anySigned = serviceJourneyMapper.existsAnyStep7SignedForCustomer(customerId);
		boolean anyStep7Signed = anySigned != null && anySigned > 0;
		Integer anyDocs = serviceJourneyMapper.existsAnyStep7DocsDeliveredForCustomer(customerId);
		boolean anyStep7DocsDelivered = anyDocs != null && anyDocs > 0;
		// 스텝8 Trial: 연습 EMA(daily_sequence=0) 완료 1건 이상 — 고객 소속 앱코드 전체
		Integer practiceEma = serviceJourneyMapper.existsHanacarePracticeEmaCompleteForCustomer(customerId);
		boolean hanacarePracticeEmaComplete = practiceEma != null && practiceEma > 0;
		// 스텝8 Trial: 첫 착용 가이드 완료(tutorial_guide_completed_at) — 고객 소속 앱코드 전체
		Integer tutorialGuide =
				serviceJourneyMapper.existsHanacareTutorialGuideCompletedForCustomer(customerId);
		boolean hanacareTutorialGuideCompleted = tutorialGuide != null && tutorialGuide > 0;
		log.info(
				"[perf][reconcile][domain-context] customerId={} reserveMs={} reserveExistsMs={} reserveVisitMs={} audiogramMs={} audiogramSecondaryMs={} customerBaseMs={} consultationMs={} profileMs={} profileCompleteMs={} saleStatusMs={} experienceSaleAtMs={} anchorMs={} anyExpMs={} expForIdMs={} fileSignatureMs={} customerFileMs={} saleContractMs={} saleDeliveryMs={} experienceDeliveryMs={} smsMs={} formMs={} phoneSmsMs={} kaphabMs={} kBenefitMs={} kBenefitPostMs={} kioihaMs={} totalMs={}",
				customerId,
				reserveStatus.reserveElapsedMs(),
				reserveStatus.reserveExistsElapsedMs(),
				reserveStatus.reserveVisitElapsedMs(),
				audiogramStatus.audiogramElapsedMs(),
				audiogramStatus.audiogramSecondaryElapsedMs(),
				customerBaseStatus.customerBaseElapsedMs(),
				consultationStatus.consultationElapsedMs(),
				profileStatus.profileElapsedMs(),
				profileStatus.profileCompleteElapsedMs(),
				profileStatus.saleStatusElapsedMs(),
				profileStatus.experienceSaleAtElapsedMs(),
				anchorStatus.anchorElapsedMs(),
				anchorStatus.anyExpElapsedMs(),
				anchorStatus.expForIdElapsedMs(),
				fileSignatureStatus.fileSignatureElapsedMs(),
				fileSignatureStatus.customerFileElapsedMs(),
				fileSignatureStatus.saleContractElapsedMs(),
				fileSignatureStatus.saleDeliveryElapsedMs(),
				fileSignatureStatus.experienceDeliveryElapsedMs(),
				smsSurveyStatus.smsElapsedMs(),
				smsSurveyStatus.formElapsedMs(),
				smsSurveyStatus.phoneSmsElapsedMs(),
				smsSurveyStatus.kaphabElapsedMs(),
				smsSurveyStatus.kBenefitElapsedMs(),
				smsSurveyStatus.kBenefitPostElapsedMs(),
				smsSurveyStatus.kioihaElapsedMs(),
				elapsedMs(totalStartedAt));

		return new ServiceJourneyReconcileDomainContext(
				customerId,
				journey,
				step6,
				reserveStatus.reserveExists(),
				reserveStatus.reserveVisitConfirmed(),
				reserveStatus.activeReservePurposes(),
				audiogramStatus.audio(),
				audiogramStatus.audiogramAtLeastTwoWithinOneYear(),
				customerBaseStatus.terms(),
				customerBaseStatus.customer(),
				consultationStatus.consultations(),
				profileStatus.profileComplete(),
				profileStatus.saleStatus(),
				profileStatus.experienceSaleAt(),
				anchorStatus.anyExperience(),
				anchorStatus.experienceForAnchor(),
				smsSurveyStatus.newConsultReserveSmsRecorded(),
				fileSignatureStatus.hasCustomerFile(),
				fileSignatureStatus.saleContractSigned(),
				fileSignatureStatus.saleDeliverySigned(),
				fileSignatureStatus.experienceDeliverSigned(),
				fileSignatureStatus.saleStep7PdfsPrinted(),
				fileSignatureStatus.experienceStep7PdfsPrinted(),
				smsSurveyStatus.customerPhoneSmsReady(),
				smsSurveyStatus.kAphabFormAStep2Complete(),
				smsSurveyStatus.kIoiHaStep12Complete(),
				smsSurveyStatus.kAphabBenefitProfileStep8Complete(),
				smsSurveyStatus.kAphabBenefitProfileStep11PostComplete(),
				hanacareAppOtpLoginExists,
				experienceStartReady,
				anyPaymentCompleted,
				anyStep7Signed,
				anyStep7DocsDelivered,
				hanacarePracticeEmaComplete,
				hanacareTutorialGuideCompleted);
	}

	/** 예약 존재/내원확인 여부를 함께 조회 */
	private ReserveStatus loadReserveStatus(Long customerId) {
		long reserveStartedAt = System.nanoTime();
		Integer reserveExists = serviceJourneyMapper.existsReserveForCustomer(customerId);
		long reserveExistsElapsedMs = elapsedMs(reserveStartedAt);
		long reserveVisitStartedAt = System.nanoTime();
		Integer reserveVisitConfirmed = serviceJourneyMapper.existsVisitedReserveForCustomer(customerId);
		long reserveVisitElapsedMs = elapsedMs(reserveVisitStartedAt);
		List<Integer> purposeCodes =
				serviceJourneyMapper.selectActiveReservePurposeCodesForCustomer(customerId);
		Set<Integer> activeReservePurposes = new HashSet<>(purposeCodes != null ? purposeCodes : List.of());
		return new ReserveStatus(
				reserveExists != null && reserveExists > 0,
				reserveVisitConfirmed != null && reserveVisitConfirmed > 0,
				activeReservePurposes,
				elapsedMs(reserveStartedAt),
				reserveExistsElapsedMs,
				reserveVisitElapsedMs);
	}

	/** 청력도 및 연 2회 검사 조건을 함께 조회 */
	private AudiogramStatus loadAudiogramStatus(Long customerId) {
		long audiogramStartedAt = System.nanoTime();
		Audiogram audio = customerAudiogramMapper.getDefaultAudiogram(customerId);
		if (audio != null) {
			ServiceJourneyAudiogramRuleSupport.cleanup(audio);
		}
		long audiogramSecondaryStartedAt = System.nanoTime();
		Integer audiogramAtLeastTwoWithinOneYear =
				serviceJourneyMapper.existsSecondAudiogramWithinOneYearFromLatest(customerId);
		return new AudiogramStatus(
				audio,
				audiogramAtLeastTwoWithinOneYear != null && audiogramAtLeastTwoWithinOneYear > 0,
				elapsedMs(audiogramStartedAt),
				elapsedMs(audiogramSecondaryStartedAt));
	}

	/** 고객 기본 엔티티 + 약관 동의 상태를 묶어 조회 */
	private CustomerBaseStatus loadCustomerBaseStatus(Long customerId) {
		long customerBaseStartedAt = System.nanoTime();
		CustomerTermsAgreement terms = customerMapper.getCustomerTermsAgreement(customerId);
		Customer customer = customerMapper.selectCustomerById(customerId);
		return new CustomerBaseStatus(terms, customer, elapsedMs(customerBaseStartedAt));
	}

	/** 상담카드 조건은 고객 상세 중간카드와 같은 tab=0 기준으로 맞춘다 */
	private ConsultationStatus loadConsultationStatus(Long customerId) {
		GetCustomerMiddleCardReq cardReq =
				GetCustomerMiddleCardReq.builder().customerId(customerId).tab("0").build();
		long consultationStartedAt = System.nanoTime();
		List<ConsultationCardData> consultations =
				consultationMapper.getConsultationForCustomerMiddleCard(cardReq);
		return new ConsultationStatus(consultations, elapsedMs(consultationStartedAt));
	}

	/** 프로필 완성/판매 상태/체험 판매일을 함께 조회 */
	private ProfileStatus loadProfileStatus(Long customerId, ServiceJourneyDto journey) {
		long profileTotalStartedAt = System.nanoTime();
		long profileCompleteStartedAt = System.nanoTime();
		Integer profileOk = serviceJourneyMapper.isCustomerProfileComplete(customerId);
		long profileCompleteElapsedMs = elapsedMs(profileCompleteStartedAt);
		long saleStatusStartedAt = System.nanoTime();
		String saleStatus =
				journey.getSaleId() != null
						? serviceJourneyMapper.selectSaleStatusByCustomer(customerId, journey.getSaleId())
						: null;
		long saleStatusElapsedMs = elapsedMs(saleStatusStartedAt);
		long experienceSaleAtStartedAt = System.nanoTime();
		LocalDateTime experienceSaleAt =
				journey.getExperienceId() != null
						? serviceJourneyMapper.selectExperienceSaleAtByCustomer(
								customerId, journey.getExperienceId())
						: null;
		long experienceSaleAtElapsedMs = elapsedMs(experienceSaleAtStartedAt);
		return new ProfileStatus(
				profileOk != null && profileOk > 0,
				saleStatus,
				experienceSaleAt,
				elapsedMs(profileTotalStartedAt),
				profileCompleteElapsedMs,
				saleStatusElapsedMs,
				experienceSaleAtElapsedMs);
	}

	/** 체험 앵커 전체/선택 체험 소유 여부를 함께 조회 */
	private AnchorStatus loadAnchorStatus(Long customerId, ServiceJourneyDto journey) {
		long anchorTotalStartedAt = System.nanoTime();
		long anyExpStartedAt = System.nanoTime();
		Integer anyExp = serviceJourneyMapper.existsAnyExperienceForCustomer(customerId);
		long anyExpElapsedMs = elapsedMs(anyExpStartedAt);
		long expForIdStartedAt = System.nanoTime();
		Integer expForId =
				journey.getExperienceId() != null
						? serviceJourneyMapper.existsExperienceForCustomer(
								customerId, journey.getExperienceId())
						: null;
		long expForIdElapsedMs = elapsedMs(expForIdStartedAt);
		return new AnchorStatus(
				anyExp != null && anyExp > 0,
				expForId != null && expForId > 0,
				elapsedMs(anchorTotalStartedAt),
				anyExpElapsedMs,
				expForIdElapsedMs);
	}

	/** 파일 존재 및 판매/체험 서명 상태를 함께 조회 */
	private FileSignatureStatus loadFileSignatureStatus(Long customerId, ServiceJourneyDto journey) {
		long fileSignatureTotalStartedAt = System.nanoTime();
		long customerFileStartedAt = System.nanoTime();
		Integer files = serviceJourneyMapper.existsCustomerFileForCustomer(customerId);
		long customerFileElapsedMs = elapsedMs(customerFileStartedAt);
		long saleContractStartedAt = System.nanoTime();
		Integer saleContractSigned =
				journey.getSaleId() != null
						? serviceJourneyMapper.existsSaleContractSignedByCustomer(
								customerId, journey.getSaleId())
						: null;
		long saleContractElapsedMs = elapsedMs(saleContractStartedAt);
		long saleDeliveryStartedAt = System.nanoTime();
		Integer saleDeliverySigned =
				journey.getSaleId() != null
						? serviceJourneyMapper.existsSaleDeliverySignatureByCustomer(
								customerId, journey.getSaleId())
						: null;
		long saleDeliveryElapsedMs = elapsedMs(saleDeliveryStartedAt);
		long experienceDeliveryStartedAt = System.nanoTime();
		Integer experienceDeliverSigned =
				journey.getExperienceId() != null
						? serviceJourneyMapper.existsExperienceDeliverSignatureByCustomer(
								customerId, journey.getExperienceId())
						: null;
		long experienceDeliveryElapsedMs = elapsedMs(experienceDeliveryStartedAt);
		long salePdfsStartedAt = System.nanoTime();
		Integer saleStep7Pdfs =
				journey.getSaleId() != null
						? serviceJourneyMapper.existsSaleStep7PdfsPrintedByCustomer(
								customerId, journey.getSaleId())
						: null;
		long salePdfsElapsedMs = elapsedMs(salePdfsStartedAt);
		long experiencePdfsStartedAt = System.nanoTime();
		Integer experienceStep7Pdfs =
				journey.getExperienceId() != null
						? serviceJourneyMapper.existsExperienceStep7PdfsPrintedByCustomer(
								customerId, journey.getExperienceId())
						: null;
		long experiencePdfsElapsedMs = elapsedMs(experiencePdfsStartedAt);
		return new FileSignatureStatus(
				files != null && files > 0,
				saleContractSigned != null && saleContractSigned > 0,
				saleDeliverySigned != null && saleDeliverySigned > 0,
				experienceDeliverSigned != null && experienceDeliverSigned > 0,
				saleStep7Pdfs != null && saleStep7Pdfs > 0,
				experienceStep7Pdfs != null && experienceStep7Pdfs > 0,
				elapsedMs(fileSignatureTotalStartedAt),
				customerFileElapsedMs,
				saleContractElapsedMs,
				saleDeliveryElapsedMs,
				experienceDeliveryElapsedMs,
				salePdfsElapsedMs,
				experiencePdfsElapsedMs);
	}

	/** 문자/설문 그룹은 스텝2·10·12 조건을 함께 조회 */
	private SmsSurveyStatus loadSmsSurveyStatus(Long customerId) {
		long smsStartedAt = System.nanoTime();
		int welcomeSms = smsMapper.existsNewConsultReserveSmsRecorded(customerId);
		long smsElapsedMs = elapsedMs(smsStartedAt);

		long formTotalStartedAt = System.nanoTime();
		long phoneSmsStartedAt = System.nanoTime();
		Integer phoneSms = serviceJourneyMapper.isCustomerPhoneSmsReady(customerId);
		long phoneSmsElapsedMs = elapsedMs(phoneSmsStartedAt);
		long kaphabStartedAt = System.nanoTime();
		Integer kaphabOk = customerKAphabFormAMapper.selectStep2CompleteFlag(customerId);
		long kaphabElapsedMs = elapsedMs(kaphabStartedAt);
		long kBenefitStartedAt = System.nanoTime();
		Integer kBenefitOk =
				customerKAphabBenefitProfileMapper.selectStep8BenefitProfileCompleteFlag(customerId);
		long kBenefitElapsedMs = elapsedMs(kBenefitStartedAt);
		long kBenefitPostStartedAt = System.nanoTime();
		Integer kBenefitPostOk =
				customerKAphabBenefitProfileMapper.selectStep11BenefitProfilePostCompleteFlag(customerId);
		long kBenefitPostElapsedMs = elapsedMs(kBenefitPostStartedAt);
		long kioihaStartedAt = System.nanoTime();
		Integer kIoiHaOk = customerKIoiHaMapper.selectStep12CompleteFlag(customerId);
		long kioihaElapsedMs = elapsedMs(kioihaStartedAt);
		return new SmsSurveyStatus(
				welcomeSms > 0,
				phoneSms != null && phoneSms > 0,
				kaphabOk != null && kaphabOk > 0,
				kIoiHaOk != null && kIoiHaOk > 0,
				kBenefitOk != null && kBenefitOk > 0,
				kBenefitPostOk != null && kBenefitPostOk > 0,
				smsElapsedMs,
				elapsedMs(formTotalStartedAt),
				phoneSmsElapsedMs,
				kaphabElapsedMs,
				kBenefitElapsedMs,
				kBenefitPostElapsedMs,
				kioihaElapsedMs);
	}

	private record ReserveStatus(
			boolean reserveExists,
			boolean reserveVisitConfirmed,
			Set<Integer> activeReservePurposes,
			long reserveElapsedMs,
			long reserveExistsElapsedMs,
			long reserveVisitElapsedMs) {}

	private record AudiogramStatus(
			Audiogram audio,
			boolean audiogramAtLeastTwoWithinOneYear,
			long audiogramElapsedMs,
			long audiogramSecondaryElapsedMs) {}

	private record CustomerBaseStatus(
			CustomerTermsAgreement terms, Customer customer, long customerBaseElapsedMs) {}

	private record ConsultationStatus(
			List<ConsultationCardData> consultations, long consultationElapsedMs) {}

	private record ProfileStatus(
			boolean profileComplete,
			String saleStatus,
			LocalDateTime experienceSaleAt,
			long profileElapsedMs,
			long profileCompleteElapsedMs,
			long saleStatusElapsedMs,
			long experienceSaleAtElapsedMs) {}

	private record AnchorStatus(
			boolean anyExperience,
			boolean experienceForAnchor,
			long anchorElapsedMs,
			long anyExpElapsedMs,
			long expForIdElapsedMs) {}

	private record FileSignatureStatus(
			boolean hasCustomerFile,
			boolean saleContractSigned,
			boolean saleDeliverySigned,
			boolean experienceDeliverSigned,
			boolean saleStep7PdfsPrinted,
			boolean experienceStep7PdfsPrinted,
			long fileSignatureElapsedMs,
			long customerFileElapsedMs,
			long saleContractElapsedMs,
			long saleDeliveryElapsedMs,
			long experienceDeliveryElapsedMs,
			long salePdfsElapsedMs,
			long experiencePdfsElapsedMs) {}

	private record SmsSurveyStatus(
			boolean newConsultReserveSmsRecorded,
			boolean customerPhoneSmsReady,
			boolean kAphabFormAStep2Complete,
			boolean kIoiHaStep12Complete,
			boolean kAphabBenefitProfileStep8Complete,
			boolean kAphabBenefitProfileStep11PostComplete,
			long smsElapsedMs,
			long formElapsedMs,
			long phoneSmsElapsedMs,
			long kaphabElapsedMs,
			long kBenefitElapsedMs,
			long kBenefitPostElapsedMs,
			long kioihaElapsedMs) {}

	private long elapsedMs(long startedAt) {
		return (System.nanoTime() - startedAt) / 1_000_000;
	}
}
