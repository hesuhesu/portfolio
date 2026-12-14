package com.hanahearing.customer.service.servicejourney.reconcile;

import com.hanahearing.consultation.dto.model.ConsultationCardData;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyDto;
import com.hanahearing.customer.dto.servicejourney.ServiceJourneyStepDto;
import com.hanahearing.domain.Audiogram;
import com.hanahearing.domain.Customer;
import com.hanahearing.domain.CustomerTermsAgreement;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

/**
 * reconcile rule 평가용 도메인 스냅샷(한 트랜잭션·한 스냅샷 안에서만 일관되게 쓸 것).
 * <p>{@code step6}: 스텝6(청음) 행 — 헤더에 체험 앵커가 없을 때 EXPERIENCE_EXISTS 등이 참조하는 context_id 출처.
 */
public record ServiceJourneyReconcileDomainContext(
		Long customerId,
		ServiceJourneyDto journey,
		ServiceJourneyStepDto step6,
		/** 스텝1 예약 존재 여부(status != 4) */
		boolean reserveExists,
		/** 스텝1 내원 확인 여부(status = 2) */
		boolean reserveVisitConfirmed,
		/** 비취소 예약의 purpose 코드 집합 — RESERVE_PURPOSE_EXISTS 평가용 */
		Set<Integer> activeReservePurposes,
		Audiogram audio,
		/** 스텝12 연 2회 검사 조건(최신 기준 1년 내 추가 검사 존재) */
		boolean audiogramAtLeastTwoWithinOneYear,
		CustomerTermsAgreement terms,
		Customer customer,
		List<ConsultationCardData> consultations,
		boolean profileComplete,
		String saleStatus,
		LocalDateTime experienceSaleAt,
		boolean anyExperience,
		boolean experienceForAnchor,
		/** 신규상담 예약 문자(sms 이력, purpose 1·2·type N/R) 존재 */
		boolean newConsultReserveSmsRecorded,
		boolean hasCustomerFile,
		/** 스텝7(판매): 계약서 서명 파일 존재 */
		boolean saleContractSigned,
		/** 스텝7(판매): 인도완료증 서명 파일 존재 */
		boolean saleDeliverySigned,
		/** 스텝7(체험): 인도완료증 서명 파일 존재 */
		boolean experienceDeliverSigned,
		/** 스텝7(판매): 계약서·인도완료증 PDF 모두 출력됨 */
		boolean saleStep7PdfsPrinted,
		/** 스텝7(체험): 계약서·인도완료증 PDF 모두 출력됨 */
		boolean experienceStep7PdfsPrinted,
		/** 대표 휴대전화 저장 + 휴대폰 번호 포맷 — 스텝2 연락처(동의·수신 확인 아님) */
		boolean customerPhoneSmsReady,
		/** K-APHAB Form A: 미착용 + 10문항 완료 (step2) */
		boolean kAphabFormAStep2Complete,
		/** K-IOI-HA: 7문항 완료 (step12) */
		boolean kIoiHaStep12Complete,
		/** K-APHAB 부록: 초기상담+미착용 24문항(step8) */
		boolean kAphabBenefitProfileStep8Complete,
		/** K-APHAB 부록: 미착용+착용 48칸(step11 post) */
		boolean kAphabBenefitProfileStep11PostComplete,
		/** 스텝8 하나케어 앱 OTP 발급 + 로그인 성공(used_at) 이력 존재 */
		boolean hanacareAppOtpLoginExists,
		/**
		 * 스텝7 체험 개시 — 체험 없으면 true(해당없음).
		 * 있으면 기간(start/end)+계약금(price&gt;0) 충족 건 1건 이상.
		 */
		boolean experienceStartReady,
		/** 스텝7 결제완료 — 고객 단위. 판매 PAID 또는 미취소 전환 체험 sale_at */
		boolean anyPaymentCompleted,
		/** 스텝7 서명 — 고객 단위. 판매 서명 또는 미취소 전환 체험 DELIVER */
		boolean anyStep7Signed,
		/** 스텝7 전달 — 고객 단위. 판매 또는 미취소 전환 체험의 계약서·인도 PDF 둘 다 */
		boolean anyStep7DocsDelivered,
		/** 스텝8 Trial: 연습 EMA(daily_sequence=0) 회차 1건 이상 완료(end_at) */
		boolean hanacarePracticeEmaComplete,
		/** 스텝8 Trial: 첫 착용 가이드 완료(tutorial_guide_completed_at) */
		boolean hanacareTutorialGuideCompleted) {

	/** 단위테스트용 — Trial·청취기록 플래그는 기본 false, 체험개시는 true */
	public static ServiceJourneyReconcileDomainContext of(
			Long customerId,
			ServiceJourneyDto journey,
			ServiceJourneyStepDto step6,
			boolean reserveExists,
			boolean reserveVisitConfirmed,
			Set<Integer> activeReservePurposes,
			Audiogram audio,
			boolean audiogramAtLeastTwoWithinOneYear,
			CustomerTermsAgreement terms,
			Customer customer,
			List<ConsultationCardData> consultations,
			boolean profileComplete,
			String saleStatus,
			LocalDateTime experienceSaleAt,
			boolean anyExperience,
			boolean experienceForAnchor,
			boolean newConsultReserveSmsRecorded,
			boolean hasCustomerFile,
			boolean saleContractSigned,
			boolean saleDeliverySigned,
			boolean experienceDeliverSigned,
			boolean saleStep7PdfsPrinted,
			boolean experienceStep7PdfsPrinted,
			boolean customerPhoneSmsReady,
			boolean kAphabFormAStep2Complete,
			boolean kIoiHaStep12Complete,
			boolean kAphabBenefitProfileStep8Complete,
			boolean kAphabBenefitProfileStep11PostComplete,
			boolean hanacareAppOtpLoginExists) {
		return new ServiceJourneyReconcileDomainContext(
				customerId,
				journey,
				step6,
				reserveExists,
				reserveVisitConfirmed,
				activeReservePurposes,
				audio,
				audiogramAtLeastTwoWithinOneYear,
				terms,
				customer,
				consultations,
				profileComplete,
				saleStatus,
				experienceSaleAt,
				anyExperience,
				experienceForAnchor,
				newConsultReserveSmsRecorded,
				hasCustomerFile,
				saleContractSigned,
				saleDeliverySigned,
				experienceDeliverSigned,
				saleStep7PdfsPrinted,
				experienceStep7PdfsPrinted,
				customerPhoneSmsReady,
				kAphabFormAStep2Complete,
				kIoiHaStep12Complete,
				kAphabBenefitProfileStep8Complete,
				kAphabBenefitProfileStep11PostComplete,
				hanacareAppOtpLoginExists,
				true,
				// 단위테스트용 근사: 고객 단위 existsAny 와 같은 OR 구조.
				// 운영 평가는 앵커 필드(experienceSaleAt 등)가 아니라 Mapper existsAny* SQL 이다.
				// 결제는 PAID 또는 체험 sale_at. 서명은 판매 서명 또는 체험 DELIVER. 전달은 PDF 둘 다.
				// sale_at 를 서명·전달에 OR 하지 않는다.
				"PAID".equals(saleStatus) || experienceSaleAt != null,
				saleDeliverySigned || experienceDeliverSigned,
				saleStep7PdfsPrinted || experienceStep7PdfsPrinted,
				false,
				false);
	}
}
