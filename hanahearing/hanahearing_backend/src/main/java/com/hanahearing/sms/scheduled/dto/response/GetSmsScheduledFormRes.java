package com.hanahearing.sms.scheduled.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(name = "sms 예약 발송 예약문구 조회 res")
public class GetSmsScheduledFormRes {

	@Schema(description = "예약 설정된 문구의 제목")
	private String title;

	@Schema(description = "예약 설정된 문구")
	private String content;

	@Schema(description = "예약 발송 활성화 여부")
	private Boolean isEnable;
}
