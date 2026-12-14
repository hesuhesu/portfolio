package com.hanahearing.sms.aligo.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class MessageMassSendRes {

	@JsonProperty("result_code")
	private Integer resultCode;

	@JsonProperty("message")
	private String message;

	@JsonProperty("msg_id")
	private Integer msgId;

	@JsonProperty("success_cnt")
	private Integer successCnt;

	@JsonProperty("error_cnt")
	private Integer errorCnt;

	@JsonProperty("msg_type")
	private String msgType;
}