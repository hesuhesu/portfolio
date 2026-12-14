package com.hanahearing.sms.kakao.alim.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class KakaoTemplateMatchResponse {

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "SMS 타입 코드 (R/D/C/C2/W/W2/N/B/S/E)")
	private String smsType;

	@Schema(description = "SMS 타입 설명")
	private String smsTypeDescription;

	@Schema(description = "매칭된 카카오 템플릿 코드. null이면 매칭되지 않음")
	private String templateCode;

	@Schema(description = "카카오톡 발송 활성화 여부 (Y/N). templateCode 가 null 이면 의미 없음")
	private String kakaoSendYn;
}
