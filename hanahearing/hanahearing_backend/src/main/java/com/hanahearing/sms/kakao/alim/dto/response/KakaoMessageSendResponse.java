package com.hanahearing.sms.kakao.alim.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class KakaoMessageSendResponse {

	@JsonProperty("code")
	private Integer code;

	@JsonProperty("message")
	private String message;

	@JsonProperty("info")
	private KakaoMessageSendInfo info;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	public static class KakaoMessageSendInfo {

		@JsonProperty("type")
		private String type;

		@JsonProperty("mid")
		private String mid;

		@JsonProperty("current")
		private Float current;

		@JsonProperty("unit")
		private Float unit;

		@JsonProperty("total")
		private Float total;

		@JsonProperty("scnt")
		private Integer scnt;

		@JsonProperty("fcnt")
		private Integer fcnt;
	}
}
