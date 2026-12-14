package com.hanahearing.sms.kakao.alim;

import com.hanahearing.common.DefaultRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "카카오 알림톡", description = "카카오 알림톡 전송 및 템플릿 매칭 관리")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sms/kakao")
public class KakaoMessageController {

	private final KakaoMessageService kakaoMessageService;

	@PostMapping("messages/send")
	@Operation(summary = "알림톡 전송", description = "customerId, sendFranchiseId, smsType로 알림톡 전송")
	public ResponseEntity sendMessage(
		@RequestBody @Valid com.hanahearing.sms.kakao.alim.dto.request.SendKakaoMessageRequest request) {
		return DefaultRes.build(kakaoMessageService.sendMessage(request));
	}

	@PostMapping("templates/list")
	@Operation(summary = "Aligo 템플릿 목록 조회", description = "sender franchise에 등록된 전체 알림톡 템플릿 조회")
	public ResponseEntity getTemplateList() {
		return DefaultRes.build(kakaoMessageService.getTemplateList());
	}

	@GetMapping("templates/match")
	@Operation(summary = "가맹점별 카카오 템플릿 매칭 목록", description = "SmsTemplateDefault 전체 타입에 대해 매칭된 templateCode 반환 (미매칭은 null)")
	public ResponseEntity getMatchList(@RequestParam Long franchiseId) {
		return DefaultRes.build(kakaoMessageService.getMatchList(franchiseId));
	}

	@PostMapping("templates/match")
	@Operation(summary = "카카오 템플릿 매칭 저장", description = "templateCode가 null/blank면 매칭 row 삭제, 있으면 upsert")
	public ResponseEntity upsertMatch(
		@RequestBody @Valid com.hanahearing.sms.kakao.alim.dto.request.UpsertKakaoTemplateMatchRequest request) {
		kakaoMessageService.upsertMatch(request);
		return DefaultRes.buildSaveMsg();
	}

	@PostMapping("templates/match/send-yn")
	@Operation(summary = "카카오톡 발송 여부 토글", description = "매칭된 템플릿의 발송 활성화 여부만 업데이트. template_code 유지. pair(C↔C2, W↔W2) 동기화 포함")
	public ResponseEntity updateKakaoSendYn(
		@RequestBody @Valid com.hanahearing.sms.kakao.alim.dto.request.UpdateKakaoTemplateSendYnRequest request) {
		kakaoMessageService.updateKakaoSendYn(request);
		return DefaultRes.buildSaveMsg();
	}
}
