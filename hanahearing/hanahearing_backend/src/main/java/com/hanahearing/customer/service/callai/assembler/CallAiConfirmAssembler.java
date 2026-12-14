package com.hanahearing.customer.service.callai.assembler;

import com.hanahearing.consultation.dto.request.InsertConsultationReq;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewConsultationDraft;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewHearingAidInfo;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ReviewReserveDraft;
import com.hanahearing.customer.service.callai.support.CallAiStrings;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.reserve.dto.request.InsertReserveReq;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import org.springframework.stereotype.Component;

/** pending 검토 초안을 실제 저장 DTO로 조립한다. */
@Component
public class CallAiConfirmAssembler {

	/** reserve 저장에 필요한 필수값을 검증하고 InsertReserveReq 를 만든다. */
	public InsertReserveReq buildInsertReserveReq(RequestRow request, PendingConfirmRequest payload,
			User user) {
		ReviewReserveDraft draft = payload.getReservationDraft();
		if (draft == null || isBlank(draft.getReserveAt()) || isBlank(draft.getReserveEndAt())
				|| draft.getPurpose() == null || isBlank(draft.getContent())) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		return InsertReserveReq.builder()
				.customerId(request.getCustomerId())
				.managerId(Long.valueOf(user.getUserId()))
				.franchiseId(request.getFranchiseId())
				.reserveAt(LocalDateTime.parse(draft.getReserveAt()))
				.reserveEndAt(LocalDateTime.parse(draft.getReserveEndAt()))
				.purpose(Long.valueOf(draft.getPurpose()))
				.content(draft.getContent())
				.hearingAidIdList(extractHearingAidIds(draft))
				.isSkipSend(Boolean.TRUE.equals(draft.getIsSkipSend()))
				.build();
	}

	/** consultation 저장에 필요한 필수값을 검증하고 InsertConsultationReq 를 만든다. */
	public InsertConsultationReq buildInsertConsultationReq(RequestRow request,
			PendingConfirmRequest payload, User user) {
		ReviewConsultationDraft draft = payload.getConsultationDraft();
		String hearingAidInfoId = buildHearingAidInfoId(draft);
		if (draft == null || isBlank(draft.getConsultationDate()) || isBlank(draft.getTitle())
				|| isBlank(hearingAidInfoId)) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
		return InsertConsultationReq.builder()
				.customerId(request.getCustomerId())
				.managerId(Long.valueOf(user.getUserId()))
				.franchiseId(request.getFranchiseId())
				.consultationDate(LocalDateTime.parse(draft.getConsultationDate()))
				.hearingAidInfoId(hearingAidInfoId)
				.type1(CallAiStrings.emptyIfNull(draft.getType1()))
				.type2(CallAiDraftAssembler.normalizeConsultationType2(
						CallAiStrings.emptyIfNull(draft.getType1()),
						CallAiStrings.emptyIfNull(draft.getType2())))
				.title(draft.getTitle())
				.complain(CallAiStrings.emptyIfNull(draft.getComplain()))
				.action(CallAiStrings.emptyIfNull(draft.getAction()))
				.record(CallAiStrings.emptyIfNull(draft.getRecord()))
				.plan(CallAiStrings.emptyIfNull(draft.getPlan()))
				.transcript(CallAiStrings.emptyIfNull(draft.getTranscript()))
				.isSkipSend(Boolean.TRUE.equals(draft.getIsSkipSend()))
				.build();
	}

	private List<Long> extractHearingAidIds(ReviewReserveDraft draft) {
		if (draft.getHearingAidIdList() != null && !draft.getHearingAidIdList().isEmpty()) {
			return draft.getHearingAidIdList();
		}
		if (draft.getHearingAidInfoList() == null) {
			return List.of();
		}
		return draft.getHearingAidInfoList().stream()
				.map(ReviewHearingAidInfo::getCustomerHearingAidId)
				.filter(Objects::nonNull)
				.filter(id -> !id.isBlank())
				.map(Long::valueOf)
				.collect(Collectors.toList());
	}

	private String buildHearingAidInfoId(ReviewConsultationDraft draft) {
		if (draft == null) {
			return "";
		}
		if (!isBlank(draft.getHearingAidInfoId())) {
			return draft.getHearingAidInfoId();
		}
		if (draft.getHearingAidInfoList() == null || draft.getHearingAidInfoList().isEmpty()) {
			return "";
		}
		return draft.getHearingAidInfoList().stream()
				.map(ReviewHearingAidInfo::getCustomerHearingAidId)
				.filter(Objects::nonNull)
				.filter(id -> !id.isBlank())
				.collect(Collectors.joining("|"));
	}

	private boolean isBlank(String value) {
		return value == null || value.isBlank();
	}
}
