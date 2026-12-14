package com.hanahearing.customer.service.callai.application;

import static com.hanahearing.filemanagement.manager.CommonFileManager.saveFile;
import com.hanahearing.call.support.CallLegResolver;
import com.hanahearing.common.utils.PhoneNumberUtils;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.FileRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.UploadResponse;
import com.hanahearing.customer.mapper.CallAiClassificationMapper;
import com.hanahearing.customer.service.callai.CallAiClassificationStatus;
import com.hanahearing.customer.service.callai.support.CallAiCandidateCustomerFinder;
import com.hanahearing.consultation.service.ConsultationTranscriptRefineService;
import com.hanahearing.domain.CustomerPhoneNumber;
import com.hanahearing.domain.Franchise;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.mock.web.MockMultipartFile;
import static com.hanahearing.common.utils.DateUtils.getTodayAsYYYYMMDD;

/** callManager 업로드와 request/file 메타 저장을 담당한다. */
@Service
@RequiredArgsConstructor
@Slf4j
public class CallAiUploadService {

	private static final String RECORDING_DOMAIN = "call_recording";
	private static final String TRANSCRIPT_DOMAIN = "call_transcript";
	private static final DateTimeFormatter CALL_MANAGER_DATETIME_FORMAT =
			DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

	private final CallAiClassificationMapper mapper;
	private final CallLegResolver callLegResolver;
	private final CallAiCandidateCustomerFinder candidateCustomerFinder;
	private final ConsultationTranscriptRefineService consultationTranscriptRefineService;

	@Value("${consultation.stt.refine.max-transcript-chars:48000}")
	private int sttRefineMaxTranscriptChars;

	/** callManager audio 업로드를 저장한다. (가맹점·고객 ID는 모르는 전제 — leg 해석은 CallLegResolver) */
	@Transactional
	public UploadResponse saveAudioUpload(String dbid, String callId, String recordId,
			String caller, String callee, String callStartedAt, String callEndedAt, MultipartFile file) {
		return saveUpload(RECORDING_DOMAIN, dbid, callId, recordId, caller, callee, callStartedAt, callEndedAt, file);
	}

	/** callManager transcript 업로드를 저장한다. */
	@Transactional
	public UploadResponse saveTranscriptUpload(String dbid, String callId, String recordId,
			String caller, String callee, String callStartedAt, String callEndedAt, MultipartFile file) {
		return saveUpload(TRANSCRIPT_DOMAIN, dbid, callId, recordId, caller, callee, callStartedAt, callEndedAt, file);
	}

	private UploadResponse saveUpload(String domain, String dbid, String callId, String recordId,
			String caller, String callee, String callStartedAt, String callEndedAt, MultipartFile file) {
		validateCallLegs(caller, callee);
		Franchise franchise = callLegResolver.requireFranchiseByCallLegs(caller, callee);
		long resolvedFranchiseId = franchise.getFranchiseId();
		validateUploadRequest(resolvedFranchiseId, dbid, file);
		CustomerResolution resolution = resolveCustomerResolution(franchise, caller, callee);
		LocalDateTime parsedCallStartedAt = parseCallManagerDateTime(callStartedAt);
		LocalDateTime parsedCallEndedAt = parseCallManagerDateTime(callEndedAt);

		RequestRow request = mapper.selectRequestByDbid(dbid);
		if (request == null) {
			request = RequestRow.builder()
					.customerId(resolution.customerId())
					.franchiseId(resolvedFranchiseId)
					.dbid(dbid)
					.callId(callId)
					.recordId(recordId)
					.caller(caller)
					.callee(callee)
					.callStartedAt(parsedCallStartedAt)
					.callEndedAt(parsedCallEndedAt)
					.matchedPhoneNumber(resolution.matchedPhoneNumber())
					.customerResolutionStatus(resolution.status())
					.build();
			mapper.insertRequest(request);
		} else {
			request.setCustomerId(resolution.customerId());
			request.setFranchiseId(resolvedFranchiseId);
			request.setCallId(callId);
			request.setRecordId(recordId);
			request.setCaller(caller);
			request.setCallee(callee);
			request.setCallStartedAt(parsedCallStartedAt);
			request.setCallEndedAt(parsedCallEndedAt);
			request.setMatchedPhoneNumber(resolution.matchedPhoneNumber());
			request.setCustomerResolutionStatus(resolution.status());
			mapper.updateRequestBaseInfo(request);
		}

		String fileKey = UUID.randomUUID().toString();
		String fileUrl = "/" + domain + "/" + getTodayAsYYYYMMDD() + "/" + resolvedFranchiseId + "/";

		MultipartFile fileToSave = prepareFileForSave(domain, file);

		saveFile(fileKey, fileToSave, fileUrl);

		FileRow fileRow = FileRow.builder()
				.fileKey(fileKey)
				.fileUrl(fileUrl)
				.fileOrgName(fileToSave.getOriginalFilename())
				.customerId(resolution.customerId())
				.dbid(dbid)
				.requestId(request.getRequestId())
				.build();

		LocalDateTime now = LocalDateTime.now();
		if (Objects.equals(domain, RECORDING_DOMAIN)) {
			mapper.insertRecordingFile(fileRow);
			mapper.updateAudioUpload(request.getRequestId(), fileKey, now);
		} else {
			mapper.insertTranscriptFile(fileRow);
			mapper.updateTranscriptUpload(request.getRequestId(), fileKey, now);
		}
		mapper.refreshReadyStatus(request.getRequestId());

		RequestRow refreshed = mapper.selectRequestById(request.getRequestId());
		log.info(
				"[call-ai] upload stored domain={} dbid={} requestId={} franchiseId={} fileKey={} fileName={} fileBytes={} gptStatus={} reviewStatus={}",
				domain,
				dbid,
				refreshed.getRequestId(),
				resolvedFranchiseId,
				fileKey,
				fileToSave.getOriginalFilename(),
				fileToSave.getSize(),
				refreshed.getGptStatus(),
				refreshed.getReviewStatus());
		return UploadResponse.builder()
				.requestId(refreshed.getRequestId())
				.customerId(refreshed.getCustomerId())
				.customerResolutionStatus(refreshed.getCustomerResolutionStatus())
				.gptStatus(refreshed.getGptStatus())
				.reviewStatus(refreshed.getReviewStatus())
				.build();
	}

	/** 고객 leg 번호로 가맹점 내 매칭 여부에 따라 분류 상태를 결정한다. */
	private CustomerResolution resolveCustomerResolution(Franchise franchise, String caller, String callee) {
		String customerPhoneLeg = callLegResolver.resolveCustomerPhoneLeg(caller, callee, franchise);
		List<CustomerPhoneNumber> matches = candidateCustomerFinder.findPhoneNumbersInFranchise(
				(long) franchise.getFranchiseId(), customerPhoneLeg);
		if (!matches.isEmpty()) {
			return new CustomerResolution(null, PhoneNumberUtils.normalizeDigitsOnly(customerPhoneLeg),
					CallAiClassificationStatus.RESOLUTION_CANDIDATE_SELECTION_REQUIRED);
		}
		return new CustomerResolution(null, null,
				CallAiClassificationStatus.RESOLUTION_NEW_CUSTOMER_REQUIRED);
	}

	/** callManager는 발신·착신 번호만 필수로 받는다. */
	/** transcript 업로드 시 Claude 보정 후 저장, audio는 원본 그대로 */
	private MultipartFile prepareFileForSave(String domain, MultipartFile file) {
		if (!Objects.equals(domain, TRANSCRIPT_DOMAIN)) {
			return file;
		}
		try {
			String originalText = new String(file.getBytes(), StandardCharsets.UTF_8);
			String trimmed = originalText.trim();
			if (trimmed.length() > sttRefineMaxTranscriptChars) {
				log.warn("[call-ai] transcript refine skipped — too long inputChars={} max={}",
						trimmed.length(), sttRefineMaxTranscriptChars);
				return file;
			}
			String refinedText = consultationTranscriptRefineService.refineCallAiTranscript(originalText);
			if (refinedText.equals(originalText)) {
				return file;
			}
			String fileName = file.getOriginalFilename() != null ? file.getOriginalFilename() : "transcript.txt";
			String contentType = file.getContentType() != null ? file.getContentType() : "text/plain";
			log.info("[call-ai] transcript refine applied fileName={} inputChars={} outputChars={}",
					fileName, originalText.length(), refinedText.length());
			return new MockMultipartFile("file", fileName, contentType, refinedText.getBytes(StandardCharsets.UTF_8));
		} catch (Exception e) {
			log.warn("[call-ai] transcript refine prepare failed — using original file", e);
			return file;
		}
	}

	private void validateCallLegs(String caller, String callee) {
		if (caller == null || caller.isBlank() || callee == null || callee.isBlank()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST,
					"발신(caller)과 착신(callee) 번호는 필수입니다.");
		}
	}

	private void validateUploadRequest(Long franchiseId, String dbid, MultipartFile file) {
		if (franchiseId == null || dbid == null || dbid.isBlank() || file == null
				|| file.isEmpty()) {
			throw new CommonException(ExceptionCode.INVALID_REQUEST);
		}
	}

	private record CustomerResolution(Long customerId, String matchedPhoneNumber, String status) {
	}

	/** callManager 전송 포맷(yyyy-MM-dd HH:mm:ss)을 LocalDateTime으로 변환한다. */
	private LocalDateTime parseCallManagerDateTime(String raw) {
		if (raw == null || raw.isBlank()) {
			return null;
		}
		try {
			return LocalDateTime.parse(raw.trim(), CALL_MANAGER_DATETIME_FORMAT);
		} catch (DateTimeParseException ignored) {
			return null;
		}
	}
}

