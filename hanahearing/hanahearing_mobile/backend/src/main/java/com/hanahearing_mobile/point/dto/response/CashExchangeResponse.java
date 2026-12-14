package com.hanahearing_mobile.point.dto.response;

import lombok.Builder;
import lombok.Data;

/** 포인트 현금 환전 신청 결과 */
@Data
@Builder
public class CashExchangeResponse {

	private long exchangedPoints;
	private long remainingBalance;
}
