package com.hanahearing.sms.aligo.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

@Data
@NoArgsConstructor
public class MessageRemainReq {

	@JsonProperty("key")
	private String key;

	@JsonProperty("userid")
	private String userId;

	public MessageRemainReq(String key, String userId) {
		this.key = key;
		this.userId = userId;
	}

	public MultiValueMap<String, String> toBasicFormDataOfMRR() {
		MultiValueMap<String, String> formData = new LinkedMultiValueMap<>();

		formData.add("key", this.key);
		formData.add("userid", this.userId);

		return formData;
	}
}