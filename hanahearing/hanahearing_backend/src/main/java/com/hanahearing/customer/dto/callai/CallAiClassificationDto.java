package com.hanahearing.customer.dto.callai;

import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 통화 AI 분류의 업로드/분류/검토 DTO 묶음 */
public class CallAiClassificationDto {

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class RequestRow {

		private Long requestId;
		private Long customerId;
		private Long franchiseId;
		private String customerName;
		private String customerAlias;
		private String franchiseName;
		private String dbid;
		private String callId;
		private String recordId;
		private String caller;
		private String callee;
		private LocalDateTime callStartedAt;
		private LocalDateTime callEndedAt;
		private String matchedPhoneNumber;
		private String customerResolutionStatus;
		private String audioFileDomain;
		private String audioFileKey;
		private LocalDateTime audioUploadedAt;
		private String transcriptFileDomain;
		private String transcriptFileKey;
		private LocalDateTime transcriptUploadedAt;
		private String gptStatus;
		private LocalDateTime gptRequestedAt;
		private LocalDateTime gptCompletedAt;
		private String reviewStatus;
		private LocalDateTime createdAt;
		private LocalDateTime updatedAt;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class FileRow {

		private String fileKey;
		private String fileUrl;
		private String fileOrgName;
		private Long customerId;
		private String dbid;
		private Long requestId;
		private Long reserveId;
		private Long consultationId;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ResultRow {

		private Long resultId;
		private Long requestId;
		private Long customerId;
		private String dbid;
		private Integer isReservation;
		private Integer isConsultation;
		private String classificationReason;
		private String gptModel;
		private String promptVersion;
		private String rawResponseJson;
		private String reservationDraftJson;
		private String consultationDraftJson;
		private String reviewStatus;
		private Long confirmedReserveId;
		private Long confirmedConsultationId;
		private String rejectedReason;
		private String failureCode;
		private String failureMessage;
		private Integer retryCount;
		/** 구글 시트 append 시 1-based 행 번호. confirm update 시 사용 */
		private Integer googleSheetRowNumber;
		private LocalDateTime createdAt;
		private LocalDateTime updatedAt;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ChatbotRequest {

		private Long requestId;
		private Long customerId;
		private String customerName;
		private String customerAlias;
		private Long franchiseId;
		private String franchiseName;
		private String dbid;
		private String caller;
		private String callee;
		private LocalDateTime callStartedAt;
		private LocalDateTime callEndedAt;
		private Integer durationSeconds;
		private String transcriptText;
		private String sttText;
		/** 기존 상담 카드 요약(비어 있으면 생략). 전사와 충돌 시 전사 우선. */
		private String customerConsultationContext;
		/** 미등록 고객이면 true — inquirySheetRow 추출 프롬프트를 추가한다. */
		@Builder.Default
		private boolean newCustomer = false;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ChatbotResponse {

		private Long requestId;
		private Integer isReservation;
		private Integer isConsultation;
		private String reason;
		private ReservationDraft reservationDraft;
		private ConsultationDraft consultationDraft;
		private InquirySheetRow inquirySheetRow;
		private String model;
		private String promptVersion;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ReservationDraft {

		private String content;
		private String reserveAt;
		private String reserveEndAt;
		private String reserveAtHint;
		private Integer purposeCode;
		private String purposeName;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ConsultationDraft {

		private String title;
		private String complain;
		private String action;
		private String record;
		private String plan;
		private String type1;
		private String type2;
		/** 통화 요약(상담 본문 textarea용). 타임스탬프·화자 태그 없이 읽기 좋은 문단 위주. */
		private String consultationSummary;
	}

	/** 구글 시트 문의 기록 한 행에 해당하는 GPT 추출 결과 */
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class InquirySheetRow {

		private String customerName;
		private String customerAlias;
		private String residence;
		private String contactNumber;
		private String counselor;
		private String wearer;
		private String wearerAge;
		private String previousExperience;
		private String inquiryType;
		@Builder.Default
		private List<String> detailTags = new ArrayList<>();
		private String interestedBrand;
		private String recommendedBrand;
		private String inquiryProduct;
		private String inquiryChannel;
		private String transferCenter;
		private String inquirySummary;
		private String hasReservation;
		private String visitIntention;
		private String purchaseProbability;
		private String followUpAction;
		private String followUpDate;
		private String remarks;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class PendingListItemResponse {

		private Long requestId;
		private Long customerId;
		private String customerName;
		private String customerAlias;
		private Long franchiseId;
		private String franchiseName;
		private String dbid;
		private Integer isReservation;
		private Integer isConsultation;
		/** 부분 확정 후 예약 row 가 이미 생성된 경우(모달에서 해당 페이지 숨김). */
		private Long confirmedReserveId;
		/** 부분 확정 후 상담 row 가 이미 생성된 경우. */
		private Long confirmedConsultationId;
		private String customerResolutionStatus;
		private String reviewStatus;
		/** 통화 시작 시각 — pending 목록 최신순 정렬 기준 */
		private LocalDateTime callStartedAt;
		private LocalDateTime createdAt;
		private LocalDateTime updatedAt;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class PendingDetailResponse {

		private Long requestId;
		private Long customerId;
		private String customerName;
		private String customerAlias;
		private Long franchiseId;
		private String franchiseName;
		private String dbid;
		private String caller;
		private String callee;
		private LocalDateTime callStartedAt;
		private LocalDateTime callEndedAt;
		private String matchedPhoneNumber;
		private String customerResolutionStatus;
		private Integer isReservation;
		private Integer isConsultation;
		private String classificationReason;
		private String gptStatus;
		private String reviewStatus;
		private String audioFileDomain;
		private String audioFileKey;
		private String transcriptFileDomain;
		private String transcriptFileKey;
		private String audioFileUrl;
		private String transcriptFileUrl;
		/** 업로드된 통화 전사 TXT 본문(검토 모달 「상담 내용」 원문). */
		private String transcriptText;
		private String model;
		private String promptVersion;
		private ReviewReserveDraft reservationDraft;
		private ReviewConsultationDraft consultationDraft;
		private InquirySheetRow inquirySheetRow;
		@Builder.Default
		private List<CallHistoryPhoneNumberListRes> candidateCustomers = new ArrayList<>();
		private LocalDateTime createdAt;
		private LocalDateTime updatedAt;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class PendingConfirmRequest {

		private String resolutionType;
		private Long selectedCustomerId;
		private Long selectedCustomerPhoneNumberId;
		private CustomerRegisterRequest newCustomer;
		private Boolean saveReservation;
		private Boolean saveConsultation;
		private ReviewReserveDraft reservationDraft;
		private ReviewConsultationDraft consultationDraft;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class PendingRejectRequest {

		private String reason;
		/** true 이면 예약 초안만 거절(상담 페이지는 유지). confirm 의 saveReservation 과 대칭 */
		private Boolean rejectReservation;
		/** true 이면 상담 초안만 거절. confirm 의 saveConsultation 과 대칭 */
		private Boolean rejectConsultation;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class PendingConfirmResponse {

		private Long requestId;
		private Long reserveId;
		private Long consultationId;
		private String reviewStatus;
		/** 이번 confirm에서 구글 시트 행 update 성공 여부 */
		private Boolean googleSheetUpdated;
		/** 구글 시트 행 번호(1-based). update/append 없으면 null */
		private Integer googleSheetRowNumber;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class UploadResponse {

		private Long requestId;
		private Long customerId;
		private String customerResolutionStatus;
		private String gptStatus;
		private String reviewStatus;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ReviewReserveDraft {

		private Long reserveId;
		private Long customerId;
		private String customerName;
		private String customerAlias;
		private String customerBirth;
		private Long managerId;
		private String managerName;
		private Long franchiseId;
		private String franchiseName;
		private String reserveAt;
		private String reserveEndAt;
		private Integer purpose;
		private String purposeName;
		private Integer status;
		private String statusName;
		private String content;
		private String createdAt;
		private String updatedAt;
		@Builder.Default
		private List<Long> hearingAidIdList = new ArrayList<>();
		@Builder.Default
		private List<ReviewHearingAidInfo> hearingAidInfoList = new ArrayList<>();
		private String dataType;
		private String createdDate;
		private Boolean isSkipSend;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ReviewConsultationDraft {

		private Long consultationId;
		private Long customerId;
		private String customerName;
		private String customerAlias;
		private String customerBirth;
		private Long franchiseId;
		private String franchiseName;
		private Long managerId;
		private String managerName;
		private String consultationDate;
		private String hearingAidInfoId;
		@Builder.Default
		private List<ReviewHearingAidInfo> hearingAidInfoList = new ArrayList<>();
		private String type1;
		private String type2;
		private String title;
		private String complain;
		private String action;
		private String record;
		private String plan;
		/** AI가 전사에서 뽑은 상담 요약(검토 모달 상담 본문 초안). */
		private String consultationSummary;
		/** 검토 모달에서 편집한 상담 본문(저장 시 consultation.transcript). */
		private String transcript;
		/** 분류 직후 CaseReport LLM으로 생성한 보고서 평문(검토 모달 보고서 탭 초안). */
		private String reportPreviewText;
		private String createdDate;
		private String dataType;
		private Boolean isSkipSend;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class ReviewHearingAidInfo {

		private String customerHearingAidId;
		private Long productId;
		private String serialNumber;
		private String side;
		private String remarks;
		private Boolean useFlag;
		private String canSubsidy;
		private Long saleId;
		private String manufacturer;
		private String customerId;
	}
}
