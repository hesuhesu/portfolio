package com.hanahearing_mobile.home.dto;

import java.time.LocalDateTime;
import lombok.Data;

/** 고객 다음 예약 1건 */
@Data
public class NextReserveRow {

	private LocalDateTime reserveAt;
	private Long purpose;
}
