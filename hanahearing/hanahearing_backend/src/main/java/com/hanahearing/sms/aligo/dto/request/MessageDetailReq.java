package com.hanahearing.sms.aligo.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

@Data
@NoArgsConstructor
public class MessageDetailReq {

	@JsonProperty("key")
	private String key;

	@JsonProperty("userid")
	private String userId;

	@JsonProperty("mid")
	private String mid;

	@JsonProperty("page")
	private String page;

	@JsonProperty("page_size")
	private String pageSize;

	public MessageDetailReq(String key, String userId, String mid) {
		this.key = key;
		this.userId = userId;
		this.mid = mid;
	}

	public MessageDetailReq(String key, String userId, String mid, String page, String pageSize) {
		this.key = key;
		this.userId = userId;
		this.mid = mid;
		this.page = page;
		this.pageSize = pageSize;
	}

	public MultiValueMap<String, String> toBasicFormDataOfMDR() {
		MultiValueMap<String, String> formData = new LinkedMultiValueMap<>();

		formData.add("key", this.key);
		formData.add("userid", this.userId);
		formData.add("mid", this.mid);

		if (this.page != null) {
			formData.add("page", this.page);
		}
		if (this.pageSize != null) {
			formData.add("page_size", this.pageSize);
		}
		return formData;
	}
}