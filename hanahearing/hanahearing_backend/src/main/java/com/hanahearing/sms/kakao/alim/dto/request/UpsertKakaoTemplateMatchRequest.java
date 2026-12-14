package com.hanahearing.sms.kakao.alim.dto.request;

import com.hanahearing.domain.SmsFranchiseKakaoTemplate;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder(toBuilder = true)
public class UpsertKakaoTemplateMatchRequest {

	@Schema(description = "가맹점 ID", example = "1")
	@NotNull
	private Long franchiseId;

	@Schema(description = "SMS 타입 (SmsTemplateDefault 코드값: R/D/C/C2/W/W2/N/B/S/E)")
	@NotBlank
	private String smsType;

	@Schema(description = "매칭할 카카오 템플릿 코드. null/blank면 매칭 row를 삭제 처리")
	private String templateCode;

	public SmsFranchiseKakaoTemplate toEntity() {
		return SmsFranchiseKakaoTemplate.builder()
			.franchiseId(franchiseId)
			.smsType(smsType)
			.templateCode(templateCode)
			.kakaoSendYn("Y")
			.build();
	}
}
