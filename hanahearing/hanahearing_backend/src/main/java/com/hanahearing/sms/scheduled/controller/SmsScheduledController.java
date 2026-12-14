package com.hanahearing.sms.scheduled.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.sms.aligo.dto.response.MessageDetailRes;
import com.hanahearing.sms.scheduled.dto.request.CancelScheduleReq;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.dto.request.GetSmsScheduledReq;
import com.hanahearing.sms.scheduled.dto.request.ToggleSmsScheduledActiveReq;
import com.hanahearing.sms.scheduled.dto.request.UpdateSmsScheduledFormReq;
import com.hanahearing.sms.scheduled.dto.response.GetSmsScheduledFormRes;
import com.hanahearing.sms.scheduled.dto.response.GetSmsScheduledRes;
import com.hanahearing.sms.scheduled.service.SmsScheduledService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sms/scheduled")
@Tag(name = "sms 예약 발송 관리 컨트롤러")
public class SmsScheduledController {

	private final SmsScheduledService smsService;

	@GetMapping
	@Operation(summary = "sms 예약 발송 목록 조회", description = """
			isEnable(예약 발송 활성화 여부)가 null일 경우 예약 문구가 없는 상태이므로
			토글 자체를 비활성화 해야됨
			""")
	public ResponseEntity<GetSmsScheduledRes> getSmsScheduled(@Valid GetSmsScheduledReq req) {
		return DefaultRes.build(smsService.getSmsScheduled(req));
	}

	@GetMapping("{msgId}")
	@Operation(summary = "sms 예약 발송 상세 조회")
	public ResponseEntity<MessageDetailRes> getSmsScheduledDetail(
			@PathVariable(value = "msgId") String msgId, Long franchiseId) {
		return DefaultRes.build(smsService.getSmsScheduledDetail(msgId, franchiseId));
	}

	@DeleteMapping
	@Operation(summary = "sms 예약 발송 취소")
	public ResponseEntity cancelSmsScheduled(@RequestBody CancelScheduleReq req) {
		return DefaultRes.build(null, smsService.cancelSmsScheduled(req));
	}

	@GetMapping("form")
	@Operation(summary = "sms 예약 발송 예약문구 조회")
	public ResponseEntity<GetSmsScheduledFormRes> getSmsScheduledForm(GetSmsScheduledFormReq req) {
		return DefaultRes.build(smsService.getSmsScheduledForm(req));
	}

	@PostMapping("form")
	@Operation(summary = "sms 예약 발송 예약문구 편집", description = """
			1. 예약문구 내에 "%발송예정일시%" 텍스트가 포함되어 있으면 해당 텍스트가 실제 문자가 발송될 발송예정일시로 치환되어 문자 발송됨
			2. 1이 없을 경우 "{발송예정일시}에 {설정된 예약문구}" 형식으로 문자 발송됨
			""")
	public ResponseEntity editSmsScheduledForm(@RequestBody @Valid UpdateSmsScheduledFormReq req) {
		smsService.editSmsScheduledForm(req);

		return DefaultRes.buildUpdateMsg();
	}

	@PostMapping("autosend")
	@Operation(summary = "sms 예약 발송 활성화, 비활성화 토글")
	public ResponseEntity toggleSmsScheduledActive(
			@RequestBody @Valid ToggleSmsScheduledActiveReq req) {
		smsService.toggleSmsScheduledActive(req);

		return DefaultRes.buildUpdateMsg();
	}
}
