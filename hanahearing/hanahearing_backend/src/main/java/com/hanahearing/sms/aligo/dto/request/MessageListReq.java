package com.hanahearing.sms.aligo.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.hanahearing.sms.aligo.AligoApiUrlManager;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;

@Data
@NoArgsConstructor
public class MessageListReq {

	@JsonProperty("key")
	@Schema(hidden = true)
	private String key = AligoApiUrlManager.getAligoApiKey();

	@JsonProperty("userid")
	@Schema(hidden = true)
	private String userId = AligoApiUrlManager.getAligoIdentifier();

	@JsonProperty("page")
	private String page;

	@JsonProperty("page_size")
	@Schema(hidden = true)
	private String pageSize = "10";

	@JsonProperty("start_date")
	@Schema(description = "조회시작일자, YYYYMMDD")
	private String startDate;

	@JsonProperty("limit_day")
	@Schema(description = "조회마감일자, INTEGER")
	private String limitDay;

	public MessageListReq(String key, String userId) {
		this.key = key;
		this.userId = userId;
	}

	public MessageListReq(String key, String userId, String startDate, String limitDay) {
		this.key = key;
		this.userId = userId;
		this.startDate = startDate;
		this.limitDay = limitDay;
	}

	public MessageListReq(String key, String userId, String page, String pageSize, String startDate,
			String limitDay) {
		this.key = key;
		this.userId = userId;
		this.page = page;
		this.pageSize = pageSize;
		this.startDate = startDate;
		this.limitDay = limitDay;
	}

	public MultiValueMap<String, String> toBasicFormDataOfMLR() {
		MultiValueMap<String, String> formData = new LinkedMultiValueMap<>();

		formData.add("key", this.key);
		formData.add("userid", this.userId);

		if (this.page != null) {
			formData.add("page", this.page);
		}
		if (this.pageSize != null) {
			formData.add("page_size", this.pageSize);
		}
		if (this.startDate != null) {
			formData.add("start_date", this.startDate);
		}
		if (this.limitDay != null) {
			formData.add("limit_day", this.limitDay);
		}

		return formData;
	}
}