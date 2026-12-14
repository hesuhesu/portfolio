package com.hanahearing.reserve.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "예약 상태 수정 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateReserveStatusReq {


	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = 1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;


	@Schema(description = "예약 ID")
	@NotNull(message = "예약 ID가 없습니다.")
	@Min(value = 1, message = "예약 ID가 없습니다.")
	private Long reserveId;

	@Schema(description = "예약 상태 / 2-방문확인, 3-방문안함, 4-예약취소")
	@NotNull(message = "예약 상태가 없습니다.")
	@Min(value = 2, message = "예약 상태가 없습니다.")
	private Long newStatus;

	Boolean isSkipSend = false;
}
