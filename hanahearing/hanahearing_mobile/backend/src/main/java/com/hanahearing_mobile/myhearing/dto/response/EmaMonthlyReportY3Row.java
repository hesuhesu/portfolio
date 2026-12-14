package com.hanahearing_mobile.myhearing.dto.response;

import lombok.Data;

/** EMA 월간 리포트 — 회차별 Y3 복수 응답 */
@Data
public class EmaMonthlyReportY3Row {

	private Long emaRoundId;
	private Long y3ItemId;
	private String y3ItemText;
}
