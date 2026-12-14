package com.hanahearing.sms.aligo.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
public class MessageListRes {

	@JsonProperty("result_code")
	@Schema(description = "결과코드(API 수신유무)", example = "0")
	private Integer resultCode;

	@JsonProperty("message")
	@Schema(description = "결과 메시지(result_code < 0 인 경우 실패 사유)", example = "SUCCESS")
	private String message;

	@JsonProperty("list")
	@Schema(description = "메시지 목록 배열")
	private List<MessageListItem> list;

	@JsonProperty("next_yn")
	@Schema(description = "다음조회목록 유무", example = "Y")
	private String nextYn;

	@Data
	@Schema(description = "메시지 목록 항목")
	public static class MessageListItem {

		@JsonProperty("mid")
		@Schema(description = "메시지 ID", example = "12345")
		private Integer mid;

		@JsonProperty("type")
		@Schema(description = "문자 구분(유형)", example = "SMS")
		private String type;

		@JsonProperty("sender")
		@Schema(description = "발신번호", example = "01012345678")
		private String sender;

		@JsonProperty("sms_count")
		@Schema(description = "전송요청수", example = "1")
		private Integer smsCount;

		@JsonProperty("reserve_state")
		@Schema(description = "요청상태", example = "RESERVED")
		private String reserveState;

		@JsonProperty("msg")
		@Schema(description = "메시지 내용", example = "테스트 메시지입니다.")
		private String msg;

		@JsonProperty("fail_count")
		@Schema(description = "처리실패건수", example = "0")
		private Integer failCount;

		@JsonProperty("reg_date")
		@Schema(description = "등록일 (YYYY-MM-DD HH:ii:ss)", example = "2025-09-02 16:00:00")
		private String regDate;

		@JsonProperty("reserve")
		@Schema(description = "예약일자 (YYYY-MM-DD HH:ii:ss)", example = "2025-09-03 10:00:00")
		private String reserve;
	}
}