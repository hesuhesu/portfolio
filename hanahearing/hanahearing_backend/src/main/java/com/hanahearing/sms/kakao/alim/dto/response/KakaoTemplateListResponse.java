package com.hanahearing.sms.kakao.alim.dto.response;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;
import java.util.Map;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties(ignoreUnknown = true)
public class KakaoTemplateListResponse {

	@JsonProperty("code")
	private Integer code;

	@JsonProperty("message")
	private String message;

	@JsonProperty("list")
	private List<KakaoTemplateItem> list;

	@JsonProperty("info")
	private Map<String, Integer> info;

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class KakaoTemplateItem {

		@JsonProperty("senderKey")
		private String senderKey;

		@JsonProperty("templtCode")
		private String templtCode;

		@JsonProperty("templtContent")
		private String templtContent;

		@JsonProperty("templtName")
		private String templtName;

		@JsonProperty("templateType")
		private String templateType;

		@JsonProperty("templateEmType")
		private String templateEmType;

		@JsonProperty("templateExtra")
		private String templateExtra;

		@JsonProperty("templateAdvert")
		private String templateAdvert;

		@JsonProperty("templtTitle")
		private String templtTitle;

		@JsonProperty("templtSubtitle")
		private String templtSubtitle;

		@JsonProperty("templtImageName")
		private String templtImageName;

		@JsonProperty("templtImageUrl")
		private String templtImageUrl;

		@JsonProperty("block")
		private String block;

		@JsonProperty("dormant")
		private String dormant;

		@JsonProperty("securityFlag")
		private String securityFlag;

		@JsonProperty("status")
		private String status;

		@JsonProperty("inspStatus")
		private String inspStatus;

		@JsonProperty("cdate")
		private String cdate;

		@JsonProperty("comments")
		private List<KakaoTemplateComment> comments;

		@JsonProperty("buttons")
		private List<KakaoTemplateButton> buttons;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class KakaoTemplateComment {

		@JsonProperty("cdate")
		private String cdate;

		@JsonProperty("name")
		private String name;

		@JsonProperty("id")
		private String id;

		@JsonProperty("userName")
		private String userName;

		@JsonProperty("commentContent")
		private String commentContent;

		@JsonProperty("createdAt")
		private String createdAt;

		@JsonProperty("status")
		private String status;
	}

	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@Builder
	@JsonIgnoreProperties(ignoreUnknown = true)
	public static class KakaoTemplateButton {

		@JsonProperty("ordering")
		private String ordering;

		@JsonProperty("name")
		private String name;

		@JsonProperty("linkType")
		private String linkType;

		@JsonProperty("linkTypeName")
		private String linkTypeName;

		@JsonProperty("linkMo")
		private String linkMo;

		@JsonProperty("linkPc")
		private String linkPc;

		@JsonProperty("linkIos")
		private String linkIos;

		@JsonProperty("linkAnd")
		private String linkAnd;
	}
}
