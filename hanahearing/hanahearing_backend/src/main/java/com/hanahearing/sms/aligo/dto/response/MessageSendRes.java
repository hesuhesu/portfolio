package com.hanahearing.sms.aligo.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class MessageSendRes {

	// NOTE : 문자보내기 - 동일내용을 1천명에게 동시전송
	@JsonProperty("result_code")
	@Schema(description = "결과코드 1 반환 혹은, 0보다 작을 시 실패 -101, 이런 경우는 message에 실패사유 표기")
	private String resultCode;

	@JsonProperty("message")
	@Schema(description = "결과 메시지")
	private String message;

	@JsonProperty("msg_id")
	@Schema(description = "메세지 고유 Id")
	private String msgId;

	@JsonProperty("success_cnt")
	@Schema(description = "요청 성공 건수")
	private Integer successCnt;

	@JsonProperty("error_cnt")
	@Schema(description = "요청 실패 건수")
	private Integer errorCnt;

	@JsonProperty("msg_type")
	@Schema(description = "메시지 타입, SMS,LMS,MMS")
	private String msgType;
}
