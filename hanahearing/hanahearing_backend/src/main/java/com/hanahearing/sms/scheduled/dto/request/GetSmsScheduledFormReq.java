package com.hanahearing.sms.scheduled.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Schema(name = "sms 예약 발송 예약문구 조회 req")
public class GetSmsScheduledFormReq {

	@Schema(description = "가맹점ID", example = "1")
	@NotNull(message = "가맹점ID는 필수입니다.")
	@Min(value = 1, message = "가맹점ID는 필수입니다.")
	private Integer franchiseId;

	@Schema(description = "SMS 타입 R : 예약확인(Reservation), D : 상담 만족도(Discussion), C : 기기 점검 안내"
			+ "(Check), W : 보증 만료 안내(Warranty end), N : 신규 상담 예약(New Consultation Reservation), 전체검색은 X"
			+ "(삭제가 없을 수도 있어서)", example = "R")
	private String type;
}
