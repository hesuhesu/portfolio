package com.hanahearing.consultation.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.common.utils.RequestContext;
import com.hanahearing.consultation.dto.request.ConsultationReportPreviewReq;
import com.hanahearing.consultation.dto.request.InsertConsultationReq;
import com.hanahearing.consultation.dto.request.UpdateConsultationReq;
import com.hanahearing.consultation.service.ConsultationService;
import com.hanahearing.customer.dto.CustomerRegisterRequest;
import com.hanahearing.domain.CustomerHearingAid;
import com.hanahearing.domain.User;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/consultation")
@Tag(name = "상담 컨트롤러", description = "")
public class ConsultationController {

	private final ConsultationService consultationService;

	@PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
	@Operation(summary = "상담 등록(JSON)")
	public ResponseEntity<Long> insertConsultationJson(@Valid @RequestBody InsertConsultationReq req) {
		// SMS soft-fail 시 RequestContext 안내를 성공 메시지에 포함
		Long response = consultationService.insertConsultation(req, null, null);
		return DefaultRes.buildCreateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "상담 등록")
	public ResponseEntity<Long> insertConsultation(@Valid @RequestPart("req") InsertConsultationReq req,
												   @RequestPart(value = "file", required = false) MultipartFile file,
												   @RequestPart(value = "audiogramImage", required = false) MultipartFile audiogramImage) {
		Long response = consultationService.insertConsultation(req, file, audiogramImage);
		return DefaultRes.buildCreateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PutMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
	@Operation(summary = "상담 수정(JSON)")
	public ResponseEntity<Long> updateConsultationJson(@Valid @RequestBody UpdateConsultationReq req) {
		Long response = consultationService.updateConsultation(req, null, null);
		return DefaultRes.buildUpdateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PutMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "상담 수정")
	public ResponseEntity<Long> updateConsultation(@Valid @RequestPart("req") UpdateConsultationReq req,
												   @RequestPart(value = "file", required = false) MultipartFile file,
												   @RequestPart(value = "audiogramImage", required = false) MultipartFile audiogramImage) {
		Long response = consultationService.updateConsultation(req, file, audiogramImage);
		return DefaultRes.buildUpdateExtraMsg(response, RequestContext.get("extraMsg"));
	}

	@PostMapping("/report/preview")
	@Operation(summary = "상담 보고서 미리보기 생성")
	public ResponseEntity<String> previewReport(@RequestBody ConsultationReportPreviewReq req) {
		return DefaultRes.build(consultationService.generateReportPreview(req));
	}

	@PostMapping(value = "/report/slack", consumes = "multipart/form-data")
	@Operation(summary = "상담 보고서 Slack 전송")
	public ResponseEntity sendReportToSlack(
			// multipart 텍스트 파트는 RequestPart 대신 RequestParam으로 받아 octet-stream 변환 이슈를 회피한다.
			@RequestParam("reportText") String reportText,
			@RequestParam("franchiseId") Integer franchiseId,
			@RequestPart(value = "audiogramImage", required = false) MultipartFile audiogramImage,
			@AuthenticationPrincipal User user
			) {
		consultationService.sendReportToSlack(reportText, audiogramImage, franchiseId, user);
		return DefaultRes.buildCreateMsg();
	}

	@DeleteMapping("/{consultationId}")
	@Operation(summary = "상담 삭제")
	public ResponseEntity deleteConsultation(
			@PathVariable(name = "consultationId") Long consultationId) {
		consultationService.deleteConsultation(consultationId);

		return DefaultRes.buildDeleteMsg();
	}

	@GetMapping("/ownedHearingAid")
	@Operation(summary = "상담 등록/수정 시 보청기 정보 선택하기 목록 조회")
	public ResponseEntity<List<CustomerHearingAid>> getConsultationOwnedHearingAid(
			@RequestParam(name = "customerId") Long customerId) {
		return DefaultRes.build(consultationService.getConsultationOwnedHearingAid(customerId));
	}

	@PostMapping("/ownedHearingAid")
	@Operation(summary = "상담 등록/수정 시 새 보청기 등록")
	public ResponseEntity insertConsultationOwnedHearingAid(
			@RequestBody CustomerRegisterRequest.HearingAid hearingAid) {
		consultationService.insertConsultationOwnedHearingAid(hearingAid.getCustomerId(), hearingAid);

		return DefaultRes.buildCreateMsg();
	}
}
