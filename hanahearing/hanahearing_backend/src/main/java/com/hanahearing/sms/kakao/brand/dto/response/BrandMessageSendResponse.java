package com.hanahearing.sms.kakao.brand.dto.response;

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
public class BrandMessageSendResponse {

	@JsonProperty("code")
	private Integer code;

	@JsonProperty("message")
	private String message;

	@JsonProperty("info")
	private BrandMessageSendInfo info;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class BrandMessageSendInfo {

		@JsonProperty("type")
		private String type;

		@JsonProperty("mid")
		private String mid;

		@JsonProperty("current")
		private Float current;

		@JsonProperty("costType")
		private String costType;

		@JsonProperty("unitCost")
		private Float unitCost;

		@JsonProperty("totalCost")
		private Float totalCost;

		@JsonProperty("scnt")
		private Integer scnt;

		@JsonProperty("fcnt")
		private Integer fcnt;
	}
}
