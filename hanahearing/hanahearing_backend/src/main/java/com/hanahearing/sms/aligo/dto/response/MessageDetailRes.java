package com.hanahearing.sms.aligo.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
@Schema(description = "sms 예약 발송 상세 조회 res")
public class MessageDetailRes {

	@JsonProperty("result_code")
	private Integer resultCode;

	@JsonProperty("message")
	private String message;

	@JsonProperty("list")
	private List<MessageDetailItem> list;

	@JsonProperty("next_yn")
	private String nextYn;

	@Data
	public static class MessageDetailItem {

		@JsonProperty("mdid")
		private String mdid;

		@JsonProperty("type")
		private String type;

		@JsonProperty("sender")
		private String sender;

		@JsonProperty("receiver")
		private String receiver;

		@JsonProperty("sms_state")
		private String smsState;

		@JsonProperty("reg_date")
		private String regDate;

		@JsonProperty("send_date")
		private String sendDate;

		@JsonProperty("reserve_date")
		private String reserveDate;
	}
}