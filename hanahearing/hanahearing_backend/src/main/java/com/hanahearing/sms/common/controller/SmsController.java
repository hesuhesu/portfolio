package com.hanahearing.sms.common.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.customer.dto.SearchCustomerReq;
import com.hanahearing.customer.dto.SearchCustomerRes;
import com.hanahearing.domain.User;
import com.hanahearing.sms.SmsUtil;
import com.hanahearing.sms.aligo.AligoApiManager;
import com.hanahearing.sms.aligo.dto.request.SmsSendReq;
import com.hanahearing.sms.aligo.dto.response.MessageSendRes;
import com.hanahearing.sms.common.dto.response.GetRemainSmsCashRes;
import com.hanahearing.sms.common.service.SmsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sms")
@Tag(name = "sms 관리 컨트롤러", description = "")
public class SmsController {

	private final SmsService smsService;

	/**
	 * 수동 SMS 전송.
	 * <p/>메뉴 자동발송({@code SmsScheduledService#defaultSendSmsByMenus})의
	 * Aligo 수신번호 soft-fail과는 성격이 다르다. 여기는 Aligo 응답(code/message)을
	 * 그대로 반환하며, 업무 트랜잭션을 깨는 경로가 아니므로 soft-fail을 강제하지 않는다.
	 */
	@PostMapping(value = "/send", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	@Operation(summary = "sms 전송", description = "수동 발송. Aligo 결과를 그대로 반환(메뉴 soft-fail과 별개).")
	public ResponseEntity<MessageSendRes> sendSms(
			@RequestPart SmsSendReq req,
			@RequestPart(name = "image1", required = false) MultipartFile image1,
			@RequestPart(name = "image2", required = false) MultipartFile image2,
			@RequestPart(name = "image3", required = false) MultipartFile image3) {

		return ResponseEntity.ok(smsService.sendSms(req, image1, image2, image3));
	}

	@GetMapping("/customer/list/{franchiseId}")
	@Operation(summary = "문자 발송 전송 대상 검색", description = "isActive, Type은 안넘겨도 상관없음")
	public ResponseEntity<SearchCustomerRes> getSmsCustomerList(
			@ParameterObject SearchCustomerReq req,
			@PathVariable(value = "franchiseId") Integer franchiseId) {
		return DefaultRes.build(smsService.getSmsCustomerList(req));
	}

	@PostMapping("/remain-cash/{franchiseId}")
	@Operation(summary = "남은 발송가능 건수 확인", description = "")
	public ResponseEntity<GetRemainSmsCashRes> getRemainSmsCash(@AuthenticationPrincipal User user,
			@PathVariable(value = "franchiseId") Long franchiseId) {
		return DefaultRes.build(smsService.getRemainSmsCash(franchiseId));
	}

	private final SmsUtil smsUtil;
	private final AligoApiManager aligoApiManager;

//	@GetMapping("test")
//	public ResponseEntity test(String msgId) {
//		return DefaultRes.build(smsUtil.getSmsMessageDetail(msgId));
//	}
//
//	@GetMapping("test2")
//	public ResponseEntity test2() {
//		return DefaultRes.build(aligoApiManager.readAllMessageList());
//	}
}
