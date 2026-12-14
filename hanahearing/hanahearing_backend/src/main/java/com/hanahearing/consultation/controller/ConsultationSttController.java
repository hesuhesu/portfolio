package com.hanahearing.consultation.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.consultation.dto.request.TranscriptRefineRequest;
import com.hanahearing.consultation.service.ConsultationSttService;
import com.hanahearing.consultation.service.ConsultationTranscriptRefineService;
import com.hanahearing.consultation.service.SlackFileService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/consultation/stt")
@Tag(name = "상담 STT", description = "상담 탭 전사(텍스트 파일은 프론트 처리, 통화 녹음은 Google STT)")
public class ConsultationSttController {

	private final ConsultationSttService consultationSttService;
	private final ConsultationTranscriptRefineService consultationTranscriptRefineService;
	private final SlackFileService slackFileService;

	@PostMapping(value = "/audio", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "통화 녹음 파일 STT (Google Speech-to-Text)")
	public ResponseEntity<Map<String, Object>> transcribeAudio(
			@RequestParam("file") MultipartFile file) {
		String transcript = consultationSttService.transcribeAudio(file);
		return DefaultRes.build(Map.of("transcript", transcript));
	}

	@PostMapping(value = "/audio/refine", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "현장녹음 종료 후 chirp_2 + phrase boost 보정 STT (레거시·음성 재전사)")
	public ResponseEntity<Map<String, Object>> transcribeAudioRefine(
			@RequestParam("file") MultipartFile file) {
		String transcript = consultationSttService.transcribeAudioRefine(file);
		return DefaultRes.build(Map.of("transcript", transcript));
	}

	@PostMapping("/transcript/refine")
	@Operation(summary = "telephony 실시간 전사 초안 → Claude Haiku + STT 보정 사전 텍스트 보정")
	public ResponseEntity<Map<String, Object>> refineTranscript(
			@Valid @RequestBody TranscriptRefineRequest req) {
		String transcript = consultationTranscriptRefineService.refineTranscript(req.getTranscript());
		return DefaultRes.build(Map.of("transcript", transcript));
	}

	@PostMapping(value = "/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public ResponseEntity<String> uploadImageSlack(
			@RequestPart("channelId") String channelId,
			@RequestPart(value = "comment", required = false) String comment,
			@RequestPart("file") MultipartFile file
	) {
		slackFileService.uploadImage(
				channelId,
				comment == null ? "이미지 업로드 테스트" : comment,
				file
		);

		return ResponseEntity.ok("Slack 이미지 업로드 성공");
	}
}
