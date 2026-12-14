package com.hanahearing.customer.service.callai;

import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingConfirmResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingDetailResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingListItemResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.PendingRejectRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.UploadResponse;
import com.hanahearing.customer.service.callai.application.CallAiClassificationExecutor;
import com.hanahearing.customer.service.callai.application.CallAiPendingReviewService;
import com.hanahearing.customer.service.callai.application.CallAiUploadService;
import com.hanahearing.domain.User;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/** 통화 AI 분류 유스케이스를 역할별 서비스에 위임하는 facade 다. */
@Service
@RequiredArgsConstructor
public class CallAiClassificationService {

	private final CallAiUploadService uploadService;
	private final CallAiClassificationExecutor classificationExecutor;
	private final CallAiPendingReviewService pendingReviewService;

	public UploadResponse saveAudioUpload(String dbid, String callId, String recordId,
			String caller, String callee, String callStartedAt, String callEndedAt, MultipartFile file) {
		return uploadService.saveAudioUpload(dbid, callId, recordId, caller, callee, callStartedAt, callEndedAt, file);
	}

	public UploadResponse saveTranscriptUpload(String dbid, String callId, String recordId,
			String caller, String callee, String callStartedAt, String callEndedAt, MultipartFile file) {
		return uploadService.saveTranscriptUpload(dbid, callId, recordId, caller, callee, callStartedAt, callEndedAt, file);
	}

	public void classifyIfReady(Long requestId) {
		classificationExecutor.classifyIfReady(requestId);
	}

	public List<PendingListItemResponse> getPendingList(User user, Integer franchiseId) {
		return pendingReviewService.getPendingList(user, franchiseId);
	}

	public PendingDetailResponse getPendingDetail(Long requestId, User user) {
		return pendingReviewService.getPendingDetail(requestId, user);
	}

	public PendingConfirmResponse confirm(Long requestId, PendingConfirmRequest payload, User user) {
		return pendingReviewService.confirm(requestId, payload, user);
	}

	public void reject(Long requestId, PendingRejectRequest payload, User user) {
		pendingReviewService.reject(requestId, payload, user);
	}
}
