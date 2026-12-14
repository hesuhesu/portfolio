package com.hanahearing.sms.aligo.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

@Data
@NoArgsConstructor
public class MessageCancelReq {

	@JsonProperty("key")
	private String key;

	@JsonProperty("userid")
	private String userId;

	@JsonProperty("mid")
	private String mid;

	public MessageCancelReq(String key, String userId, String mid) {
		this.key = key;
		this.userId = userId;
		this.mid = mid;
	}

	public MultiValueMap<String, String> toBasicFormDataOfMCR() {
		MultiValueMap<String, String> formData = new LinkedMultiValueMap<>();

		formData.add("key", this.key);
		formData.add("userid", this.userId);
		formData.add("mid", this.mid);

		return formData;
	}
}
