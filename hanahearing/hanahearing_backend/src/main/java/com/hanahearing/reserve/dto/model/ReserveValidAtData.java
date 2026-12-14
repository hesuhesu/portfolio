package com.hanahearing.reserve.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Schema(description = "고객정보 중간 탭 예약일시 검증용 data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ReserveValidAtData {

	@Schema(description = "예약 일시")
	private LocalDateTime reserveAt;

	@Schema(description = "예약 종료 일시")
	private LocalDateTime reserveEndAt;
}
