package com.hanahearing.sms.kakao.alim.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdateKakaoTemplateSendYnRequest {

	@Schema(description = "가맹점 ID", example = "1")
	@NotNull
	private Long franchiseId;

	@Schema(description = "SMS 타입 (SmsTemplateDefault 코드값: R/D/C/C2/W/W2/N/B/S/E)")
	@NotBlank
	private String smsType;

	@Schema(description = "카카오톡 발송 활성화 여부 (Y/N)")
	@NotBlank
	@Pattern(regexp = "[YN]", message = "kakaoSendYn 은 Y 또는 N 이어야 합니다.")
	private String kakaoSendYn;
}
