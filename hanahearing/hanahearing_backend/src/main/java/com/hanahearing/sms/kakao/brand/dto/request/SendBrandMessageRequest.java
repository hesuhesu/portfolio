package com.hanahearing.sms.kakao.brand.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SendBrandMessageRequest {

	@Schema(description = "메시지를 수신할 고객 ID", example = "1")
	@NotNull
	private Long customerId;

	@Schema(description = "메시지 내용(지점 정보 등)을 조회할 가맹점 ID. 카카오 API 인증용 sender franchise와 다름")
	@NotNull
	private Long sendFranchiseId;

	@Schema(description = "전송할 브랜드 메시지 템플릿 코드", example = "AAAA0000")
	@NotBlank
	private String templateCode;

	@Schema(description = "타겟팅 설정 (M: 마수동 유저, N: 마수동 유저 중 채널 친구, I: 발송 대상 ∩ 채널 친구)",
		example = "I", allowableValues = {"M", "N", "I"})
	@NotBlank
	private String kakaoTarget;

	@Schema(description = "수신자 치환 메시지 맵. 키는 템플릿의 send_variable 문자열(예: \"#{고객명}\"), 값은 치환값")
	private Map<String, String> receiverMessageMap;

	@Schema(description = "광고 분류 (Y or N, 기본 Y)", example = "Y")
	private String advertYn;

	@Schema(description = "실패 시 대체문자 전송 여부 (Y or N, 기본 N)", example = "N")
	private String failoverYn;

	@Schema(description = "대체문자 유형 (SMS, LMS, MMS). failoverYn=Y일 때 필수", example = "SMS")
	private String failoverType;

	@Schema(description = "실패 시 대체문자 제목")
	private String failoverSubject;

	@Schema(description = "실패 시 대체문자 내용")
	private String failoverContent;

	@Schema(description = "예약 발송 일시 (YYYYMMDDHHmmSS, 14자리). Aligo 스펙 senddate. null/blank면 즉시 발송",
		example = "20260731110000")
	private String senddate;
}
