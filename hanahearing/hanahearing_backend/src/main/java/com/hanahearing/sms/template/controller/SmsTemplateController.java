package com.hanahearing.sms.template.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.SmsTemplates;
import com.hanahearing.domain.User;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.sms.template.dto.request.CreateSmsTemplatesReq;
import com.hanahearing.sms.template.dto.request.FindSmsTemplatesReq;
import com.hanahearing.sms.template.dto.request.UpdateSmsTemplatesReq;
import com.hanahearing.sms.template.dto.response.FindSmsTemplatesRes;
import com.hanahearing.sms.template.service.SmsTemplateService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sms/templates")
@Tag(name = "sms 저장 문구 컨트롤러", description = "")
public class SmsTemplateController {

	private final SmsTemplateService smsService;

	@PostMapping("{franchiseId}")
	@Operation(summary = "sms 저장 문구 생성", description = "")
	public ResponseEntity<Integer> createSmsTemplates(@AuthenticationPrincipal User user,
			@RequestBody @Valid CreateSmsTemplatesReq req,
			@PathVariable(value = "franchiseId") Integer franchiseId) {
		return DefaultRes.build(smsService.createSmsTemplates(franchiseId, req));
	}

	@PostMapping("list/{franchiseId}")
	@Operation(summary = "sms 저장 문구 조회", description = "")
	public ResponseEntity<List<FindSmsTemplatesRes>> findSmsTemplatesList(
			@AuthenticationPrincipal User user, @RequestBody @Valid FindSmsTemplatesReq req,
			@PathVariable(value = "franchiseId") Integer franchiseId) {
		return DefaultRes.build(smsService.findSmsTemplatesList(req));
	}

	@GetMapping("{franchiseId}/{smsTemplatesId}")
	@Operation(summary = "sms 저장 문구 상세조회", description = "")
	public ResponseEntity<SmsTemplates> getSmsTemplates(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@PathVariable(value = "smsTemplatesId") Integer smsTemplatesId) {
		return DefaultRes.build(smsService.getSmsTemplates(smsTemplatesId));
	}

	@PutMapping("{franchiseId}/{smsTemplatesId}")
	@Operation(summary = "sms 저장 문구 수정", description = "")
	public ResponseEntity<Integer> updateSmsTemplates(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@RequestBody @Valid UpdateSmsTemplatesReq req,
			@PathVariable(value = "smsTemplatesId") Integer smsTemplatesId) {
		return DefaultRes.build(smsService.updateSmsTemplates(smsTemplatesId, req));
	}

	@DeleteMapping("{franchiseId}")
	@Operation(summary = "sms 저장 문구 삭제", description = "")
	public ResponseEntity<?> deleteSmsTemplates(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Integer franchiseId,
			@RequestBody List<Integer> smsTemplatesIds) {

		if (smsTemplatesIds == null || smsTemplatesIds.isEmpty()) {
			throw new CommonException(ExceptionCode.NULL_NOT_ALLOWED);
		}

		smsTemplatesIds.forEach(smsService::deleteSmsTemplates); // 단일 삭제 호출

		return DefaultRes.buildDeleteMsg();
	}
}
