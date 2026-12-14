package com.hanahearing.sms.aligo.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class MessageCancelRes {

	/// 1은 성공 -804는 전송실패
	@JsonProperty("result_code")
	private Integer resultCode;

	@JsonProperty("message")
	private String message;

	@JsonProperty("cancel_date")
	private String cancelDate;
}