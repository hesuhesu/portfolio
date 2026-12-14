package com.hanahearing.customer.listeningrecord.dto.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;

/** mo_ema_round 조회 행 */
@Data
public class CustomerListeningRecordRoundRow {

	private Long emaRoundId;
	private Long emaId;
	private LocalDate emaDate;
	private Integer dailySequence;
	private LocalDateTime sendTime;
	private LocalDateTime startAt;
	private LocalDateTime endAt;
}
