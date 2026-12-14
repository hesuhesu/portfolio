package com.hanahearing_mobile.point.domain;

import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 포인트 현금 환전 신청 — `mo_point_cash_exchange` */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PointCashExchange {

	private Long pointCashExchangeId;
	private Long appCodeId;
	private Long pointHistoryId;
	private String bank;
	private String accountName;
	private String accountNumber;
	private Long exchangePoints;
	private LocalDateTime requestedAt;
	/** 신청 상태 — 기본 REQUESTED */
	private String status;

	public void markRequestedNow() {
		this.requestedAt = LocalDateTime.now();
	}
}
