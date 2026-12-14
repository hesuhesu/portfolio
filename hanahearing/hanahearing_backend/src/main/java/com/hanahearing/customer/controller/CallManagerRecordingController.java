package com.hanahearing.customer.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotRequest;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.ChatbotResponse;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.RequestRow;
import com.hanahearing.customer.dto.callai.CallAiClassificationDto.UploadResponse;
import com.hanahearing.customer.service.callai.CallAiClassificationClient;
import com.hanahearing.customer.service.callai.CallAiClassificationService;
import com.hanahearing.customer.service.callai.assembler.CallAiDraftAssembler;
import com.hanahearing.customer.service.callai.googlesheets.CallAiGoogleSheetsClient;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/** callManager 업로드 엔드포인트 */
@RestController
@RequiredArgsConstructor
@Slf4j
@RequestMapping("/api/callmanager/recordings")
@Tag(name = "callManager 통화 업로드", description = "callManager 통화 audio/transcript 업로드")
public class CallManagerRecordingController {

	private final CallAiClassificationService callAiClassificationService;
	private final CallAiClassificationClient classificationClient;
	private final CallAiDraftAssembler draftAssembler;
	private final CallAiGoogleSheetsClient googleSheetsClient;

	@PostMapping("/audio")
	@Operation(summary = "통화 녹음 audio 업로드")
	public ResponseEntity<UploadResponse> uploadAudio(
			@RequestParam String dbid,
			@RequestParam(required = false) String callId,
			@RequestParam(required = false) String recordId,
			@RequestParam String caller,
			@RequestParam String callee,
			@RequestParam(required = false) String callStartedAt,
			@RequestParam(required = false) String callEndedAt,
			@RequestPart MultipartFile file) {
		return uploadAndClassify("audio", dbid, callId, recordId, caller, callee, callStartedAt, callEndedAt, file,
				callAiClassificationService::saveAudioUpload);
	}

	@PostMapping("/transcript")
	@Operation(summary = "통화 전사 transcript 업로드")
	public ResponseEntity<UploadResponse> uploadTranscript(
			@RequestParam String dbid,
			@RequestParam(required = false) String callId,
			@RequestParam(required = false) String recordId,
			@RequestParam String caller,
			@RequestParam String callee,
			@RequestParam(required = false) String callStartedAt,
			@RequestParam(required = false) String callEndedAt,
			@RequestPart MultipartFile file) {
		return uploadAndClassify("transcript", dbid, callId, recordId, caller, callee, callStartedAt, callEndedAt, file,
				callAiClassificationService::saveTranscriptUpload);
	}

	/** audio/transcript 공통 후처리(ready 시 분류 트리거)를 하나로 유지한다. */
	private ResponseEntity<UploadResponse> uploadAndClassify(String kind, String dbid, String callId,
			String recordId, String caller, String callee, String callStartedAt, String callEndedAt, MultipartFile file,
			RecordingUploader uploader) {
		log.info(
				"[call-ai] recording upload received kind={} dbid={} callId={} recordId={} caller={} callee={} fileName={} fileBytes={}",
				kind, dbid, callId, recordId, caller, callee, file.getOriginalFilename(), file.getSize());
		UploadResponse response = uploader.upload(dbid, callId, recordId, caller, callee, callStartedAt, callEndedAt, file);
		callAiClassificationService.classifyIfReady(response.getRequestId());
		log.info(
				"[call-ai] recording upload completed kind={} dbid={} requestId={} gptStatus={} reviewStatus={} customerResolutionStatus={}",
				kind, dbid, response.getRequestId(), response.getGptStatus(), response.getReviewStatus(),
				response.getCustomerResolutionStatus());
		return DefaultRes.buildCreateMsg(response);
	}

	/** transcript txt → Claude 분류 + 구글 시트 등록 경량 테스트 (DB 저장 없음, local/dev 전용) */
	@PostMapping("/test-sheets")
	@Operation(summary = "[테스트] transcript → Claude 분류 + 구글 시트 등록 (DB 미사용)")
	public ResponseEntity<ChatbotResponse> testGoogleSheets(
			@RequestPart MultipartFile transcriptFile,
			@RequestParam(defaultValue = "테스트센터") String franchiseName) {
		String transcriptText = new String(readBytes(transcriptFile), StandardCharsets.UTF_8);

		ChatbotRequest payload = ChatbotRequest.builder()
				.requestId(0L)
				.franchiseName(franchiseName)
				.transcriptText(transcriptText)
				.newCustomer(true)
				.build();

		ChatbotResponse response = classificationClient.classify(payload);
		response.setInquirySheetRow(
				draftAssembler.normalizeInquirySheetRow(response.getInquirySheetRow()));

		RequestRow dummyRequest = RequestRow.builder()
				.requestId(0L)
				.franchiseName(franchiseName)
				.createdAt(LocalDateTime.now())
				.build();
		googleSheetsClient.appendRow(response.getInquirySheetRow(), dummyRequest, null);

		return ResponseEntity.ok(response);
	}

	private static byte[] readBytes(MultipartFile file) {
		try {
			return file.getBytes();
		} catch (Exception e) {
			throw new IllegalArgumentException("파일 읽기 실패", e);
		}
	}

	@FunctionalInterface
	private interface RecordingUploader {
		UploadResponse upload(String dbid, String callId, String recordId, String caller,
				String callee, String callStartedAt, String callEndedAt, MultipartFile file);
	}
}
