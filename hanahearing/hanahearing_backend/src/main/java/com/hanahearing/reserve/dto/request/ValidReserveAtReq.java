package com.hanahearing.reserve.dto.request;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "예약 등록 Req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ValidReserveAtReq {

	@Schema(description = "예약 ID")
	@NotNull(message = "예약 ID가 없습니다.")
	@Min(value = 1, message = "예약 ID가 없습니다.")
	private Long reserveId;

	@Schema(description = "가맹점 ID")
	@NotNull(message = "가맹점 ID가 없습니다.")
	@Min(value = 1, message = "가맹점 ID가 없습니다.")
	private Long franchiseId;

	@Schema(description = "예약 일시")
	@NotNull(message = "예약 일시가 없습니다.")
	private LocalDateTime reserveAt;

	@Schema(description = "예약 종료 일시")
	@NotNull(message = "예약 종료 일시가 없습니다.")
	private LocalDateTime reserveEndAt;
}
