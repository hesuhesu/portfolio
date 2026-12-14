package com.hanahearing.sms.kakao.alim.dto.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties(ignoreUnknown = true)
public class KakaoMessageCancelResponse {

	/** 알리고 카카오 취소 응답: 성공 코드 = 1 (전송 API의 0과 다름) */
	@JsonProperty("code")
	private Integer code;

	@JsonProperty("message")
	private String message;
}
