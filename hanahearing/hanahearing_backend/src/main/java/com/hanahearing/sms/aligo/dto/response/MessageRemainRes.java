package com.hanahearing.sms.aligo.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class MessageRemainRes {

	@JsonProperty("result_code")
	private Integer resultCode;

	@JsonProperty("message")
	private String message;

	@JsonProperty("SMS_CNT")
	private Integer smsCnt;

	@JsonProperty("LMS_CNT")
	private Integer lmsCnt;

	@JsonProperty("MMS_CNT")
	private Integer mmsCnt;
}