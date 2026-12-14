package com.hanahearing.sms.kakao.brand;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.sms.kakao.brand.dto.request.CreateBrandTemplateRequest;
import com.hanahearing.sms.kakao.brand.dto.request.SendBrandMessageRequest;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "브랜드 메시지", description = "알리고 브랜드 메시지(BrandTalk) 템플릿 생성/조회 및 전송")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/sms/brand")
public class BrandMessageController {

	private final BrandMessageService brandMessageService;

	@PostMapping("templates/create")
	@Operation(summary = "브랜드 메시지 템플릿 생성",
			description = "TEXT 타입 템플릿 생성. 승인 없이 등록 즉시 발송 가능. 버튼/쿠폰은 JSON 직렬화하여 Aligo 전달")
	public ResponseEntity createTemplate(@RequestBody @Valid CreateBrandTemplateRequest request) {
		return DefaultRes.build(brandMessageService.createTemplate(request));
	}

	@PostMapping("templates/list")
	@Operation(summary = "브랜드 메시지 템플릿 목록 조회",
			description = "sender franchise에 등록된 전체 브랜드 메시지 템플릿 조회 (기본 page=1, pageSize=200)")
	public ResponseEntity getTemplateList() {
		return DefaultRes.build(brandMessageService.getTemplateList());
	}

	@PostMapping("messages/send")
	@Operation(summary = "브랜드 메시지 전송",
			description = "templateCode 기반 전송. receiverMessageMap은 템플릿 send_variables에 대한 치환값. "
					+ "kakaoTarget(M/N/I) 필수")
	public ResponseEntity sendMessage(@RequestBody @Valid SendBrandMessageRequest request) {
		return DefaultRes.build(brandMessageService.sendMessage(request));
	}
}
