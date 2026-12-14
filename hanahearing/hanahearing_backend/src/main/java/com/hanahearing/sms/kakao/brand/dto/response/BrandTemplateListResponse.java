package com.hanahearing.sms.kakao.brand.dto.response;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties(ignoreUnknown = true)
public class BrandTemplateListResponse {

	@JsonProperty("code")
	private Integer code;

	@JsonProperty("message")
	private String message;

	@JsonProperty("pageInfo")
	private BrandPageInfo pageInfo;

	@JsonProperty("data")
	private List<BrandTemplateListItem> data;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class BrandPageInfo {

		@JsonProperty("nextYn")
		private String nextYn;

		@JsonProperty("page")
		private Integer page;

		@JsonProperty("pageSize")
		private Integer pageSize;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class BrandTemplateListItem {

		@JsonProperty("templateCode")
		private String templateCode;

		@JsonProperty("templtName")
		@JsonAlias({"templateName"})
		private String templtName;

		@JsonProperty("templateType")
		private String templateType;

		@JsonProperty("templateStatus")
		private String templateStatus;

		@JsonProperty("templateStatusLabel")
		private String templateStatusLabel;

		/**
		 * 치환 변수 목록. 응답 형태가 문자열/배열/객체 등 바뀔 수 있어 Object로 수용 후 Service에서 변환.
		 */
		@JsonProperty("send_variable")
		private Object sendVariable;

		@JsonProperty("create_at")
		private String createAt;
	}
}
