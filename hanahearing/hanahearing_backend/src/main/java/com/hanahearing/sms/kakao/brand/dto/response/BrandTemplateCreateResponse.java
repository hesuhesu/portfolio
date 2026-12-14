package com.hanahearing.sms.kakao.brand.dto.response;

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
public class BrandTemplateCreateResponse {

	@JsonProperty("code")
	private Integer code;

	@JsonProperty("message")
	private String message;

	@JsonProperty("data")
	private BrandTemplateCreateData data;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class BrandTemplateCreateData {

		@JsonProperty("templateCode")
		private String templateCode;

		@JsonProperty("name")
		private String name;

		@JsonProperty("chatBubbleType")
		private String chatBubbleType;

		@JsonProperty("content")
		private String content;

		@JsonProperty("adult")
		private Boolean adult;

		@JsonProperty("createdAt")
		private String createdAt;

		@JsonProperty("modifiedAt")
		private String modifiedAt;

		@JsonProperty("status")
		private String status;

		@JsonProperty("buttons")
		private List<BrandTemplateButton> buttons;

		@JsonProperty("coupon")
		private BrandTemplateCoupon coupon;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class BrandTemplateButton {

		@JsonProperty("name")
		private String name;

		@JsonProperty("linkType")
		private String linkType;

		@JsonProperty("linkM")
		private String linkM;

		@JsonProperty("linkP")
		private String linkP;

		@JsonProperty("linkI")
		private String linkI;

		@JsonProperty("linkA")
		private String linkA;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class BrandTemplateCoupon {

		@JsonProperty("title")
		private String title;

		@JsonProperty("description")
		private String description;

		@JsonProperty("linkM")
		private String linkM;

		@JsonProperty("linkA")
		private String linkA;

		@JsonProperty("linkI")
		private String linkI;
	}
}
