package com.hanahearing.customer.mapper;

import com.hanahearing.customer.dto.servicejourney.*;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/** 서비스 여정(체크리스트) MyBatis 매퍼 — 포커스·스텝·첨부·reconcile·아카이브 조회·갱신 */
@Mapper
public interface ServiceJourneyMapper {

	/** 고객별 여정 UI 포커스(체험·판매 대표 ID) 조회 */
	ServiceJourneyFocusDto selectCustomerJourneyFocus(@Param("customerId") Long customerId);

	/** 고객별 여정 UI 포커스 upsert */
	void upsertCustomerJourneyFocus(@Param("customerId") Long customerId,
			@Param("focusExperienceId") Long focusExperienceId,
			@Param("focusSaleId") Long focusSaleId,
			@Param("updatedBy") Long updatedBy);

	/** 고객별 여정 UI 포커스 삭제 */
	void deleteCustomerJourneyFocus(@Param("customerId") Long customerId);

	/** 해당 고객에 판매(sale)가 존재하면 1, 없으면 0 */
	Integer existsSaleForCustomer(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId);

	/** 해당 고객에 체험(experience)이 존재하면 1, 없으면 0 */
	Integer existsExperienceForCustomer(@Param("customerId") Long customerId,
			@Param("experienceId") Long experienceId);

	/** 미취소 현장청음(ONSITE)이 1건 이상이면 1 */
	Integer existsOnsiteExperienceForCustomer(@Param("customerId") Long customerId);

	/** 스텝6 「현장청음(카드생성)」만 해제. 스텝 완료 시각은 유지 */
	void uncheckOnsiteHearingPreferenceItems(@Param("customerId") Long customerId);

	/** 고객·컨텍스트별 활성 서비스 여정 헤더 1건 조회 */
	ServiceJourneyDto selectActiveServiceJourney(@Param("customerId") Long customerId,
			@Param("contextType") String contextType,
			@Param("contextId") Long contextId);

	/** 신규 서비스 여정 헤더 삽입 */
	void insertServiceJourney(@Param("customerId") Long customerId,
			@Param("contextType") String contextType,
			@Param("contextId") Long contextId);

	/** 서비스 여정 ID로 헤더 조회 */
	ServiceJourneyDto selectServiceJourneyById(@Param("serviceJourneyId") Long serviceJourneyId);

	/**
	 * 템플릿 기준 기본 스텝 행 삽입 — 전 스텝 COMMON / context_id NULL.
	 * focusContextType·focusContextId 인자는 호환용(미사용).
	 */
	void insertDefaultJourneySteps(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("focusContextType") String focusContextType,
			@Param("focusContextId") Long focusContextId);

	/** 템플릿 기준 스텝별 체크리스트 항목 삽입 */
	void insertDefaultJourneyStepItems(@Param("serviceJourneyId") Long serviceJourneyId);

	/** 여정 ID 기준 스텝 목록 조회 */
	List<ServiceJourneyStepDto> selectJourneySteps(@Param("serviceJourneyId") Long serviceJourneyId);

	/** 여정 ID 기준 전체 체크리스트 항목 조회 */
	List<ServiceJourneyItemDto> selectJourneyStepItems(@Param("serviceJourneyId") Long serviceJourneyId);

	/** 여정 ID 기준 스텝 첨부 목록 조회 */
	List<ServiceJourneyAttachmentDto> selectJourneyStepAttachments(
			@Param("serviceJourneyId") Long serviceJourneyId);

	/** 고객별 활성 공통(common) 여정 헤더 조회 */
	ServiceJourneyDto selectActiveCommonJourney(@Param("customerId") Long customerId);

	/** 고객별 활성 공통(common) 여정 ID만 조회 */
	Long selectActiveCommonJourneyId(@Param("customerId") Long customerId);

	/** 고객 기준 현재 활성 여정 1건(최신) */
	ServiceJourneyDto selectLatestActiveJourneyByCustomer(@Param("customerId") Long customerId);

	/** 고객 소유 검증 포함 — 서비스 여정 ID로 헤더 조회 */
	ServiceJourneyDto selectServiceJourneyByIdForCustomer(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("customerId") Long customerId);

	/** 공통 여정의 체크리스트 항목을 대상 여정으로 복사 */
	void copyJourneyStepItemsFromCommonToTarget(@Param("sourceJourneyId") Long sourceJourneyId,
			@Param("targetJourneyId") Long targetJourneyId);

	/** 체크리스트 항목 체크 여부·체크자 갱신 */
	void updateJourneyStepItemChecked(@Param("journeyStepItemId") Long journeyStepItemId,
			@Param("isChecked") boolean isChecked,
			@Param("checkedBy") String checkedBy);

	/** 자동 reconcile용 — 여정의 체크리스트 항목·메타 행 조회 */
	List<ServiceJourneyItemReconcileRow> selectJourneyStepItemsForReconcile(
			@Param("serviceJourneyId") Long serviceJourneyId);

	/** 여정 단위 첨부 개수 집계(템플릿 항목별) */
	List<ServiceJourneyAttachmentCountRow> selectAttachmentCountsForJourney(
			@Param("serviceJourneyId") Long serviceJourneyId);

	/** 고객 프로필 필수 항목 충족 시 1 — reconcile용 */
	Integer isCustomerProfileComplete(@Param("customerId") Long customerId);

	/** 대표 휴대전화 저장 + 국내 휴대폰 포맷(01x, 숫자 10~11자리) — 스텝2 연락처 reconcile */
	Integer isCustomerPhoneSmsReady(@Param("customerId") Long customerId);

	/** 고객 소유 판매의 상태 코드 조회 */
	String selectSaleStatusByCustomer(@Param("customerId") Long customerId, @Param("saleId") Long saleId);

	/** 고객 소유 체험의 sale_at 조회 */
	LocalDateTime selectExperienceSaleAtByCustomer(@Param("customerId") Long customerId,
			@Param("experienceId") Long experienceId);

	/** 고객에게 체험 1건이라도 있으면 1 — reconcile 경량 조회 */
	Integer existsAnyExperienceForCustomer(@Param("customerId") Long customerId);

	/**
	 * 스텝7 체험 개시: 체험 없음→1. 있으면 기간(start/end)+계약금(price&gt;0) 충족 1건 이상→1.
	 */
	Integer isExperienceStartReadyForCustomer(@Param("customerId") Long customerId);

	/**
	 * 스텝7 결제 AUTO — 고객 단위 1건+ OR.
	 * 판매 PAID 또는 미취소 전환 체험(sale_at). paid_at·retrieve_at·customer.type 제외.
	 */
	Integer existsAnyPaidSaleForCustomer(@Param("customerId") Long customerId);

	/**
	 * 스텝7 서명 AUTO — 고객 단위 1건+ OR.
	 * 판매 서명 또는 미취소 전환 체험 experience_file.file_type='DELIVER'.
	 */
	Integer existsAnyStep7SignedForCustomer(@Param("customerId") Long customerId);

	/**
	 * 스텝7 전달 AUTO — 고객 단위 1건+ OR.
	 * 판매 계약서·인도 PDF 둘 다, 또는 미취소 전환 체험의 동일 두 컬럼.
	 */
	Integer existsAnyStep7DocsDeliveredForCustomer(@Param("customerId") Long customerId);

	/** 상세보기용 — 최근 PAID 판매(없으면 최신 판매) */
	Long selectLatestSaleIdForDocsPreview(@Param("customerId") Long customerId);

	/** 상세보기용 — 고객 소유 판매 목록(셀렉트) */
	List<ServiceJourneyDocsPreviewSaleDto> selectDocsPreviewSalesForCustomer(
			@Param("customerId") Long customerId);

	/** 스텝8 하나케어앱 OTP: 발급+로그인 성공(used_at) 이력 존재 시 1 — reconcile 경량 조회 */
	Integer existsHanacareAppOtpLoginForCustomer(@Param("customerId") Long customerId);

	/** 고객의 하나케어 앱 코드(mo_app_code) 존재 시 1 — 스텝9 「하나케어 앱 사용 기록」 자동체크 조건 */
	Integer existsMoAppCodeForCustomer(@Param("customerId") Long customerId);

	/**
	 * 스텝10·11·12 EMA 싱크 판정용: 같은 여정의 스텝9 「하나케어 앱 사용 기록」 체크 여부.
	 * 항목이 없으면 null.
	 */
	Boolean selectHanacareAppUsageRecordChecked(@Param("serviceJourneyId") Long serviceJourneyId);

	/**
	 * 스텝8 Trial: 연습 EMA(daily_sequence=0) 회차 1건 이상 완료(end_at) 시 1.
	 * 고객 소속 앱코드 전체 기준(여정 판매/체험 앵커 무관).
	 */
	Integer existsHanacarePracticeEmaCompleteForCustomer(@Param("customerId") Long customerId);

	/**
	 * 스텝8 Trial: 첫 착용 가이드 완료(tutorial_guide_completed_at) 시 1.
	 * 고객 소속 앱코드 전체 기준(여정 판매/체험 앵커 무관).
	 */
	Integer existsHanacareTutorialGuideCompletedForCustomer(@Param("customerId") Long customerId);

	/** 스텝1 예약 존재 여부(취소 status=4 제외) — reconcile 경량 조회 */
	Integer existsReserveForCustomer(@Param("customerId") Long customerId);

	/** 스텝1 방문확인 여부(status=2) — reconcile 경량 조회 */
	Integer existsVisitedReserveForCustomer(@Param("customerId") Long customerId);

	/** 비취소 예약의 purpose 코드 목록 — RESERVE_PURPOSE_EXISTS 평가용 */
	List<Integer> selectActiveReservePurposeCodesForCustomer(@Param("customerId") Long customerId);

	/** 스텝12 최근 1년 내 추가 청력검사(최신 제외) 존재 여부 — reconcile 경량 조회 */
	Integer existsSecondAudiogramWithinOneYearFromLatest(@Param("customerId") Long customerId);

	/** 고객 파일(고객 단위) 존재 시 1 — reconcile용 */
	Integer existsCustomerFileForCustomer(@Param("customerId") Long customerId);

	/** 스텝3 이경검사 */
	Integer existsCustomerOtoscopyImageFile(@Param("customerId") Long customerId);

	/** 스텝7 서명 체크: 판매 계약서 서명 파일 존재 */
	Integer existsSaleContractSignedByCustomer(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId);

	/** 스텝7 서명 체크: 판매 인도완료증 서명 파일 존재 */
	Integer existsSaleDeliverySignatureByCustomer(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId);

	/** 스텝7 서명 체크: 체험 인도완료증 서명 파일 존재 */
	Integer existsExperienceDeliverSignatureByCustomer(@Param("customerId") Long customerId,
			@Param("experienceId") Long experienceId);

	/** 스텝7 전달: 판매 계약서·인도완료증 PDF 모두 출력됨 */
	Integer existsSaleStep7PdfsPrintedByCustomer(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId);

	/** 스텝7 전달: 체험 계약서·인도완료증 PDF 모두 출력됨 */
	Integer existsExperienceStep7PdfsPrintedByCustomer(@Param("customerId") Long customerId,
			@Param("experienceId") Long experienceId);

	/** 고객·여정에 속한 스텝 1건 (검증용) */
	ServiceJourneyStepDto selectJourneyStepForActiveJourney(@Param("customerId") Long customerId,
			@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("stepNo") int stepNo);

	/** 스텝 ID 기준 체크리스트 항목 목록 조회 */
	List<ServiceJourneyItemDto> selectJourneyStepItemsByJourneyStepId(
			@Param("journeyStepId") Long journeyStepId);

	/** 스텝 내 미체크 체크리스트 항목 개수 */
	int countUncheckedJourneyStepItems(@Param("journeyStepId") Long journeyStepId);

	/** 활성 템플릿에 연결된 체크리스트 행 수(빈 스텝·완료 판정 경계용) */
	int countJourneyStepItemsWithActiveTemplate(@Param("journeyStepId") Long journeyStepId);

	/** 스텝 예정일(scheduled_date) 갱신 */
	void updateJourneyStepScheduledDate(@Param("journeyStepId") Long journeyStepId,
			@Param("scheduledDate") LocalDate scheduledDate);

	/** 스텝 메모 갱신 */
	void updateJourneyStepMemo(@Param("journeyStepId") Long journeyStepId,
			@Param("stepMemo") String stepMemo);

	/** 스텝 완료 시각 갱신 */
	void updateJourneyStepCompletedAt(@Param("journeyStepId") Long journeyStepId,
			@Param("completedAt") LocalDateTime completedAt);

	/** 스텝 강제 완료 사유 갱신 */
	void updateJourneyStepForceCompleteReason(@Param("journeyStepId") Long journeyStepId,
			@Param("forceCompleteReason") String forceCompleteReason);

	/** 여정 헤더의 현재 스텝 번호 갱신 */
	void updateServiceJourneyCurrentStepNo(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("currentStepNo") int currentStepNo);

	/** 여정 헤더 전체 완료 시각 갱신 */
	void updateServiceJourneyHeaderCompletedAt(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("completedAt") LocalDateTime completedAt);

	/** 스텝 시작 시각 — 기존 값이 있으면 유지 */
	void updateJourneyStepStartedAtIfNull(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("stepNo") int stepNo,
			@Param("startedAt") LocalDateTime startedAt);

	/** 특정 여정·스텝에 템플릿 항목이 이미 매핑된 행 수 */
	int countTemplateItemOnJourneyStep(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("stepNo") int stepNo,
			@Param("templateItemId") Long templateItemId);

	/** 스텝 첨부 1건 삽입(파일 메타) */
	void insertJourneyStepAttachment(@Param("journeyStepId") Long journeyStepId,
			@Param("templateItemId") Long templateItemId,
			@Param("fileKey") String fileKey,
			@Param("fileUrl") String fileUrl,
			@Param("originalFilename") String originalFilename,
			@Param("fileSize") Long fileSize);

	/** 고객 소유 검증 포함 — 첨부 1건 조회 */
	ServiceJourneyAttachmentDto selectJourneyAttachmentForCustomer(@Param("attachmentId") Long attachmentId,
			@Param("customerId") Long customerId);

	/** CommonFileMapper(service_journey_file) 등록 — 재트래킹 복사 시 동일 file_key 는 생략 */
	void insertServiceJourneyFile(@Param("fileKey") String fileKey,
			@Param("fileUrl") String fileUrl,
			@Param("originalFilename") String originalFilename);

	/** service_journey_file 에서 file_key 로 물리 삭제 */
	void deleteServiceJourneyFileByFileKey(@Param("fileKey") String fileKey);

	/** 동일 file_key 를 가진 활성 첨부 행 수(물리 삭제·file 테이블 삭제 판단) */
	int countActiveJourneyAttachmentsByFileKey(@Param("fileKey") String fileKey);

	/** 첨부 1건 소프트삭제 */
	void softDeleteJourneyStepAttachment(@Param("attachmentId") Long attachmentId);

	/** 서비스 여정 헤더 소프트삭제(고객 소유 검증) */
	void softDeleteServiceJourney(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("customerId") Long customerId);

	/** 지정 여정을 제외한 고객의 활성 여정을 소프트삭제 */
	void softDeleteOtherActiveJourneys(@Param("customerId") Long customerId,
			@Param("keepServiceJourneyId") Long keepServiceJourneyId);

	/** 단일 활성 여정의 앵커(sale/experience) 갱신 */
	void updateServiceJourneyAnchors(@Param("serviceJourneyId") Long serviceJourneyId,
			@Param("saleId") Long saleId,
			@Param("experienceId") Long experienceId);

	/** 활성 여정 스냅샷을 기록용(소프트삭제 상태) 헤더로 복제 */
	void insertServiceJourneyArchive(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId,
			@Param("experienceId") Long experienceId,
			@Param("currentStepNo") Integer currentStepNo,
			@Param("completedAt") LocalDateTime completedAt);

	/** 방금 적재한 기록용 스냅샷 헤더 ID 조회 */
	Long selectLatestJourneyHistoryIdByAnchor(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId,
			@Param("experienceId") Long experienceId);

	/** 고객+(sale_id, experience_id) 쌍 일치 과거 여정 스냅샷(최신) — 포커스 복원용 */
	ServiceJourneyDto selectLatestJourneyHistoryByAnchors(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId,
			@Param("experienceId") Long experienceId);

	/** 고객+판매 앵커 기준 과거 여정 스냅샷(최신) — 스텝7+ 복원용 */
	ServiceJourneyDto selectLatestJourneyHistoryBySale(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId);

	/** 고객+체험 앵커 기준 과거 여정 스냅샷(최신, 판매 앵커 무관) — 디버그·임시 조회용 */
	ServiceJourneyDto selectLatestJourneyHistoryByExperience(@Param("customerId") Long customerId,
			@Param("experienceId") Long experienceId);

	/** 체험 단독(sale_id IS NULL) 과거 헤더 스냅샷 최신 — A 모드 복원·AA 시 스텝6 복원 소스 */
	ServiceJourneyDto selectLatestJourneyHistoryExperienceOnly(@Param("customerId") Long customerId,
			@Param("experienceId") Long experienceId);

	/** 재트래킹용 — service_journey 헤더 신규 삽입(현재 스텝·완료 시각) */
	void insertServiceJourneyRetrack(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId,
			@Param("experienceId") Long experienceId,
			@Param("currentStepNo") int currentStepNo,
			@Param("completedAt") LocalDateTime completedAt);

	/** 판매·체험 앵커 기준 활성 여정 ID(최신 1건) */
	Long selectLatestActiveJourneyIdByAnchor(@Param("customerId") Long customerId,
			@Param("saleId") Long saleId,
			@Param("experienceId") Long experienceId);

	/** 스텝 행 1건 삽입(DTO 바인딩) */
	void insertJourneyStepRow(ServiceJourneyStepDto row);

	/** 체크리스트 항목 복제 삽입(체크 상태·시각 포함) */
	void insertJourneyStepItemCopy(@Param("journeyStepId") Long journeyStepId,
			@Param("templateItemId") Long templateItemId,
			@Param("isChecked") boolean isChecked,
			@Param("checkedBy") String checkedBy,
			@Param("checkedAt") LocalDateTime checkedAt);

	/** 스텝 메타(컨텍스트·예정일·메모·완료/시작 시각) 스냅샷 반영 */
	void updateJourneyStepSnapshot(@Param("journeyStepId") Long journeyStepId,
			@Param("contextType") String contextType,
			@Param("contextId") Long contextId,
			@Param("scheduledDate") LocalDate scheduledDate,
			@Param("stepMemo") String stepMemo,
			@Param("forceCompleteReason") String forceCompleteReason,
			@Param("startedAt") LocalDateTime startedAt,
			@Param("completedAt") LocalDateTime completedAt);

	/** 체크 항목 스냅샷 반영(과거 checkedAt 보존) */
	void updateJourneyStepItemSnapshot(@Param("journeyStepItemId") Long journeyStepItemId,
			@Param("isChecked") boolean isChecked,
			@Param("checkedBy") String checkedBy,
			@Param("checkedAt") LocalDateTime checkedAt);

	/** 스텝 단위 첨부 소프트삭제 */
	void softDeleteJourneyStepAttachmentsByJourneyStepId(@Param("journeyStepId") Long journeyStepId);

	/** 본부 롤백 언락 시각 설정/해제(null=클리어) */
	void updateJourneyStepHqEditUnlockedAt(
			@Param("journeyStepId") Long journeyStepId,
			@Param("hqEditUnlockedAt") LocalDateTime hqEditUnlockedAt);

	/** 해당 스텝 PENDING 롤백 요청 건수 */
	int countPendingRollbackByJourneyStepId(@Param("journeyStepId") Long journeyStepId);

	/** 여정 내 PENDING 롤백이 걸린 journey_step_id 목록 */
	List<Long> selectPendingRollbackJourneyStepIds(@Param("serviceJourneyId") Long serviceJourneyId);

	/** 상담 저장 1회 LLM 평가 — 체크리스트 항목당 1행 INSERT. 같은 문의 NOW() 로 judged_at 을 맞춘다 */
	void insertConsultationJourneyAiEvaluations(
			@Param("rows") List<ConsultationJourneyAiEvaluationDto> rows);

	/** 고객의 최신 judged_at 시각에 해당하는 평가 행. GET 툴팁은 step_no + item_label 정확 일치로 매핑한다 */
	List<ConsultationJourneyAiEvaluationDto> selectLatestConsultationJourneyAiEvaluationsByCustomer(
			@Param("customerId") Long customerId);
}
