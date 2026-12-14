package com.hanahearing.sms.kakao.alim.dto.request;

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
public class SendKakaoMessageRequest {

	@Schema(description = "메시지를 수신할 고객 ID", example = "1")
	@NotNull
	private Long customerId;

	@Schema(description = "메시지 내용(지점 정보 등)을 조회할 가맹점 ID. 카카오 API 인증용 sender franchise와 다름")
	@NotNull
	private Long sendFranchiseId;

	@Schema(description = "전송할 알림톡 타입 (SmsTemplateDefault 코드값: R/D/C/C2/W/W2/N/B/S/E)")
	@NotBlank
	private String smsType;

	@Schema(description = "동적 placeholder 맵. 고정 placeholder(franchiseName, phoneNumber)는 자동 주입되며, 이 필드는 추가 변수만 전달")
	private Map<String, String> additionalPlaceholders;

	@Schema(description = "예약 발송 일시 (YYYYMMDDHHmmSS, 14자리). Aligo 스펙 senddate. null/blank면 즉시 발송",
		example = "20260731140000")
	private String senddate;
}
