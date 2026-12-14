package com.hanahearing.customer.service.callai;

/**
 * 통화 AI 분류·검토 파이프라인 상태 상수.
 * {@code call_ai_classification_request.gpt_status}, {@code review_status},
 * {@code customer_resolution_status} 및 result.review_status 에 저장된다.
 */
public final class CallAiClassificationStatus {

	// --- gpt_status: 녹음 업로드 → GPT 분류 실행 흐름 ---

	/** 녹음·전사 파일이 아직 모두 없음. request 최초 생성 시 gpt/review 동시 설정. */
	public static final String WAITING_FILES = "WAITING_FILES";
	/** audio·transcript 업로드 완료. {@code classifyIfReady}·복구 스케줄러의 분류 대기 상태. */
	public static final String READY_FOR_CLASSIFICATION = "READY_FOR_CLASSIFICATION";
	/** GPT(Claude) 분류 API 호출 중. READY 또는 FAILED에서만 1회 점유(중복 실행 방지). */
	public static final String CLASSIFYING = "CLASSIFYING";

	// --- review_status: 분류 결과 가맹점 검토 흐름 (gpt_status와 함께 전이) ---

	/**
	 * GPT 분류는 끝났으나 고객 미확정(customer_id 없음·customer_resolution 미해소).
	 * pending 목록에 노출되며, confirm 전 기존 고객 선택 또는 신규 등록이 필요하다.
	 */
	public static final String WAITING_CUSTOMER_RESOLUTION = "WAITING_CUSTOMER_RESOLUTION";
	/**
	 * 고객 확정 후 예약·상담 초안 검토 대기.
	 * pending 목록·confirm/reject API 대상. 분류 완료 시 gpt_status에도 동일 값이 설정된다.
	 */
	public static final String PENDING_REVIEW = "PENDING_REVIEW";
	/**
	 * GPT가 예약·상담 모두 해당 없음으로 분류.
	 * 가맹점 검토 큐에 넣지 않고 자동 종료(review만 설정, gpt_status는 PENDING_REVIEW 유지).
	 */
	public static final String NO_ACTION_REQUIRED = "NO_ACTION_REQUIRED";
	/** 가맹점이 초안을 확정하고 reserve/consultation 저장 완료. 종료 상태. */
	public static final String CONFIRMED = "CONFIRMED";
	/** 가맹점이 예약·상담을 전부 거절(확정 건 없음). 종료 상태. */
	public static final String REJECTED = "REJECTED";
	/**
	 * GPT 분류 실패. failure_code·failure_message·retry_count 기록.
	 * 일시 오류 코드이고 재시도 상한 미만이면 FAILED→CLASSIFYING 재분류 가능.
	 */
	public static final String FAILED = "FAILED";

	// --- customer_resolution_status: callManager 업로드 시 발신번호→고객 매칭 ---

	/** confirm 시 기존 고객 선택 또는 신규 등록으로 customer_id 확정 완료. */
	public static final String RESOLUTION_RESOLVED = "RESOLVED";
	/**
	 * 업로드 시 발신번호가 가맹점 내 1건 이상 고객과 일치.
	 * customer_id는 비워 두고, confirm에서 EXISTING 해소가 필요하다.
	 */
	public static final String RESOLUTION_CANDIDATE_SELECTION_REQUIRED =
			"CANDIDATE_SELECTION_REQUIRED";
	/**
	 * 업로드 시 발신번호 매칭 고객 없음.
	 * GPT 요청에 newCustomer 플래그 전달, 신규상담 분류 시 구글 시트 append 대상.
	 */
	public static final String RESOLUTION_NEW_CUSTOMER_REQUIRED = "NEW_CUSTOMER_REQUIRED";

	private CallAiClassificationStatus() {
	}
}
