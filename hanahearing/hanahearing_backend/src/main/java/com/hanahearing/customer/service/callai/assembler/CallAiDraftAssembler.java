package com.hanahearing.customer.service.callai.assembler;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.call.history.dto.res.CallHistoryPhoneNumberListRes;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ConsultationDraft;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.InquirySheetRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingDetailResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReservationDraft;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ResultRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewConsultationDraft;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewReserveDraft;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.support.CallAiStrings;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.reserve.domain.ReservePurpose;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.apache.commons.lang3.StringUtils;

/** GPT 응답 초안을 서버 검토용 draft JSON으로 정규화한다. */
@Component
@Slf4j
public class CallAiDraftAssembler {

	private static final Set<String> VISIT_TYPE2 = Set.of("일반", "착용", "피팅", "병원");
	private static final Set<String> PHONE_TYPE2 = Set.of("일반상담", "CS콜");

	private final ObjectMapper objectMapper;

	public CallAiDraftAssembler(ObjectMapper objectMapper) {
		this.objectMapper = objectMapper;
	}

	/** 분류 LLM 응답의 필수 필드를 검증한다. */
	public void validateChatbotResponse(ChatbotResponse response) {
		if (response == null || response.getIsReservation() == null
				|| response.getIsConsultation() == null || response.getReason() == null) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		if (!List.of(0, 1).contains(response.getIsReservation())
				|| !List.of(0, 1).contains(response.getIsConsultation())) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	/** GPT 예약 초안을 pending 검토용 reserve draft 로 보정한다. */
	public ReviewReserveDraft normalizeReservationDraft(RequestRow request, ReservationDraft source) {
		ReviewReserveDraft draft = defaultReserveDraft(request);
		if (source == null) {
			return draft;
		}
		draft.setContent(CallAiStrings.emptyIfNull(source.getContent()));
		draft.setReserveAt(CallAiStrings.emptyIfNull(source.getReserveAt()));
		draft.setReserveEndAt(CallAiStrings.emptyIfNull(source.getReserveEndAt()));
		int purpose = normalizePurposeForDraft(source.getPurposeCode());
		draft.setPurpose(purpose);
		draft.setPurposeName(ReservePurpose.labelOf((long) purpose));
		return draft;
	}

	/** GPT 상담 초안을 pending 검토용 consultation draft 로 보정한다. */
	public ReviewConsultationDraft normalizeConsultationDraft(RequestRow request,
			ConsultationDraft source) {
		ReviewConsultationDraft draft = defaultConsultationDraft(request);
		if (source == null) {
			return draft;
		}
		draft.setTitle(CallAiStrings.emptyIfNull(source.getTitle()));
		draft.setComplain(CallAiStrings.emptyIfNull(source.getComplain()));
		draft.setAction(CallAiStrings.emptyIfNull(source.getAction()));
		draft.setRecord(CallAiStrings.emptyIfNull(source.getRecord()));
		draft.setPlan(CallAiStrings.emptyIfNull(source.getPlan()));
		String type1 = CallAiStrings.emptyIfNull(source.getType1());
		String type2 = CallAiStrings.emptyIfNull(source.getType2());
		draft.setType1(type1);
		// type1에 맞지 않는 type2는 서버에서 비움 (프론트·프롬프트와 동일 규칙)
		draft.setType2(normalizeConsultationType2(type1, type2));
		String summary = CallAiStrings.emptyIfNull(source.getConsultationSummary());
		draft.setConsultationSummary(summary);
		// 검토 모달 상담 본문 초기값: 요약이 있으면 transcript에도 채워 confirm·재조회 시 일관되게 내려간다.
		if (!summary.isEmpty()) {
			draft.setTranscript(summary);
		}
		return draft;
	}

	/** 방문상담·전화상담 type2만 허용, 그 외·불일치 값은 빈 문자열. */
	public static String normalizeConsultationType2(String type1, String type2) {
		if (StringUtils.isBlank(type2)) {
			return "";
		}
		if ("방문상담".equals(type1) && VISIT_TYPE2.contains(type2)) {
			return type2;
		}
		if ("전화상담".equals(type1) && PHONE_TYPE2.contains(type2)) {
			return type2;
		}
		return "";
	}

	/** 실패 시에도 UI가 동일한 draft 구조를 받도록 기본값을 채운다. */
	public ReviewReserveDraft defaultReserveDraft(RequestRow request) {
		return ReviewReserveDraft.builder()
				.reserveId(0L)
				.customerId(request.getCustomerId())
				.customerName(CallAiStrings.emptyIfNull(request.getCustomerName()))
				.customerAlias(request.getCustomerAlias())
				.customerBirth("")
				.managerId(0L)
				.managerName("")
				.franchiseId(request.getFranchiseId())
				.franchiseName(CallAiStrings.emptyIfNull(request.getFranchiseName()))
				.reserveAt("")
				.reserveEndAt("")
				.purpose(ReservePurpose.LEGACY_GENERAL.getCode())
				.purposeName("")
				.status(1)
				.statusName("")
				.content("")
				.createdAt("")
				.updatedAt("")
				.dataType("reserve")
				.createdDate(null)
				.isSkipSend(false)
				.build();
	}

	/** 실패 시에도 UI가 동일한 draft 구조를 받도록 기본값을 채운다. */
	public ReviewConsultationDraft defaultConsultationDraft(RequestRow request) {
		return ReviewConsultationDraft.builder()
				.consultationId(null)
				.customerId(request.getCustomerId())
				.customerName(CallAiStrings.emptyIfNull(request.getCustomerName()))
				.customerAlias(request.getCustomerAlias())
				.customerBirth("")
				.franchiseId(request.getFranchiseId())
				.franchiseName(CallAiStrings.emptyIfNull(request.getFranchiseName()))
				.managerId(0L)
				.managerName("")
				.consultationDate("")
				.hearingAidInfoId("")
				.type1("")
				.type2("")
				.title("")
				.complain("")
				.action("")
				.record("")
				.plan("")
				.consultationSummary("")
				.transcript("")
				.reportPreviewText(null)
				.createdDate(null)
				.dataType("consultation")
				.isSkipSend(false)
				.build();
	}

	/** GPT가 추출한 inquirySheetRow를 null 방어 + 기본값으로 정규화한다. */
	public InquirySheetRow normalizeInquirySheetRow(InquirySheetRow source) {
		if (source == null) {
			return defaultInquirySheetRow();
		}
		source.setCustomerName(defaultOrFallback(source.getCustomerName(), "미확인"));
		source.setResidence(CallAiStrings.emptyIfNull(source.getResidence()));
		source.setContactNumber(CallAiStrings.emptyIfNull(source.getContactNumber()));
		source.setCounselor(defaultOrFallback(source.getCounselor(), "본인"));
		source.setWearer(defaultOrFallback(source.getWearer(), "본인"));
		source.setWearerAge(defaultOrFallback(source.getWearerAge(), "미확인"));
		source.setPreviousExperience(defaultOrFallback(source.getPreviousExperience(), "미확인"));
		source.setInquiryType(defaultOrFallback(source.getInquiryType(), "제품문의"));
		if (source.getDetailTags() == null) {
			source.setDetailTags(new ArrayList<>());
		}
		source.setInterestedBrand(CallAiStrings.emptyIfNull(source.getInterestedBrand()));
		source.setRecommendedBrand(CallAiStrings.emptyIfNull(source.getRecommendedBrand()));
		source.setInquiryProduct(CallAiStrings.emptyIfNull(source.getInquiryProduct()));
		source.setInquiryChannel(CallAiStrings.emptyIfNull(source.getInquiryChannel()));
		source.setTransferCenter(CallAiStrings.emptyIfNull(source.getTransferCenter()));
		source.setInquirySummary(CallAiStrings.emptyIfNull(source.getInquirySummary()));
		source.setHasReservation(defaultOrFallback(source.getHasReservation(), "X"));
		source.setVisitIntention(defaultOrFallback(source.getVisitIntention(), "보통"));
		source.setPurchaseProbability(defaultOrFallback(source.getPurchaseProbability(), "중간"));
		source.setFollowUpAction(CallAiStrings.emptyIfNull(source.getFollowUpAction()));
		source.setFollowUpDate(CallAiStrings.emptyIfNull(source.getFollowUpDate()));
		source.setRemarks(CallAiStrings.emptyIfNull(source.getRemarks()));
		return source;
	}

	private InquirySheetRow defaultInquirySheetRow() {
		return InquirySheetRow.builder()
				.customerName("미확인")
				.residence("")
				.contactNumber("")
				.counselor("본인")
				.wearer("본인")
				.wearerAge("미확인")
				.previousExperience("미확인")
				.inquiryType("제품문의")
				.detailTags(new ArrayList<>())
				.interestedBrand("")
				.recommendedBrand("")
				.inquiryProduct("")
				.inquiryChannel("")
				.transferCenter("")
				.inquirySummary("")
				.hasReservation("X")
				.visitIntention("보통")
				.purchaseProbability("중간")
				.followUpAction("")
				.followUpDate("")
				.remarks("")
				.build();
	}

	public ReviewReserveDraft parseReviewReserveDraft(String json) {
		try {
			return objectMapper.readValue(json, ReviewReserveDraft.class);
		} catch (Exception e) {
			throw new CommonException(ExceptionCode.FAILED_PARSING);
		}
	}

	public ReviewConsultationDraft parseReviewConsultationDraft(String json) {
		try {
			return objectMapper.readValue(json, ReviewConsultationDraft.class);
		} catch (Exception e) {
			throw new CommonException(ExceptionCode.FAILED_PARSING);
		}
	}

	public String writeJson(Object value) {
		try {
			return objectMapper.writeValueAsString(value);
		} catch (JsonProcessingException e) {
			throw new CommonException(ExceptionCode.FAILED_PARSING);
		}
	}

	/** request/result 를 합쳐 pending 상세 응답을 만든다. */
	public PendingDetailResponse buildPendingDetail(RequestRow request, ResultRow result,
			List<CallHistoryPhoneNumberListRes> candidateCustomers, String transcriptText) {
		return PendingDetailResponse.builder()
				.requestId(request.getRequestId())
				.customerId(request.getCustomerId())
				.customerName(request.getCustomerName())
				.customerAlias(request.getCustomerAlias())
				.franchiseId(request.getFranchiseId())
				.franchiseName(request.getFranchiseName())
				.dbid(request.getDbid())
				.caller(request.getCaller())
				.callee(request.getCallee())
				.callStartedAt(request.getCallStartedAt())
				.callEndedAt(request.getCallEndedAt())
				.matchedPhoneNumber(request.getMatchedPhoneNumber())
				.customerResolutionStatus(request.getCustomerResolutionStatus())
				.isReservation(result.getIsReservation())
				.isConsultation(result.getIsConsultation())
				.classificationReason(result.getClassificationReason())
				.gptStatus(request.getGptStatus())
				.reviewStatus(request.getReviewStatus())
				.audioFileDomain(request.getAudioFileDomain())
				.audioFileKey(request.getAudioFileKey())
				.transcriptFileDomain(request.getTranscriptFileDomain())
				.transcriptFileKey(request.getTranscriptFileKey())
				.audioFileUrl(buildFileUrl(request.getAudioFileDomain(), request.getAudioFileKey()))
				.transcriptFileUrl(
						buildFileUrl(request.getTranscriptFileDomain(), request.getTranscriptFileKey()))
				.transcriptText(transcriptText == null ? "" : transcriptText)
				.model(result.getGptModel())
				.promptVersion(result.getPromptVersion())
				.reservationDraft(parseReviewReserveDraft(result.getReservationDraftJson()))
				.consultationDraft(parseReviewConsultationDraft(result.getConsultationDraftJson()))
				.inquirySheetRow(
						CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED
								.equals(request.getCustomerResolutionStatus())
										? extractInquirySheetRowFromRaw(result.getRawResponseJson())
										: null)
				.candidateCustomers(
						candidateCustomers == null ? new ArrayList<>() : candidateCustomers)
				.createdAt(request.getCreatedAt())
				.updatedAt(request.getUpdatedAt())
				.build();
	}

	/** rawResponseJson 에서 inquirySheetRow 를 꺼내 정규화한다. 키가 없으면 null 반환. */
	public InquirySheetRow extractInquirySheetRowFromRaw(String rawResponseJson) {
		if (rawResponseJson == null || rawResponseJson.isBlank()) {
			return null;
		}
		try {
			var tree = objectMapper.readTree(rawResponseJson);
			var node = tree.get("inquirySheetRow");
			if (node == null || node.isNull()) {
				return null;
			}
			InquirySheetRow row = objectMapper.treeToValue(node, InquirySheetRow.class);
			return normalizeInquirySheetRow(row);
		} catch (Exception e) {
			log.warn("[call-ai] rawResponseJson에서 inquirySheetRow 추출 실패", e);
			return null;
		}
	}

	private String buildFileUrl(String domain, String key) {
		if (StringUtils.isBlank(domain) || StringUtils.isBlank(key)) {
			return null;
		}
		return "/hanahearingFile/" + domain + "/" + key;
	}

	private String defaultOrFallback(String value, String fallback) {
		return (value == null || value.isBlank()) ? fallback : value;
	}

	/** LLM이 null·범위 밖 purpose를 내면 기본값(2)으로 보정 */
	private static int normalizePurposeForDraft(Integer purposeCode) {
		if (purposeCode == null || !ReservePurpose.isValidCodeForInsert(purposeCode)) {
			return ReservePurpose.LEGACY_GENERAL.getCode();
		}
		return purposeCode;
	}
}
