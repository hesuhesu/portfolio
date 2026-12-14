package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDateTime;
import lombok.Data;

/** EMA 회차별 Q1/Q4/Y1 응답 — 말소리 이해 능력 집계용 */
@Data
public class EmaSpeechRoundAnswerRow {

	private Long emaRoundId;
	private Long q1ItemId;
	private Long q4ItemId;
	private Long y1ItemId;
	private Integer y1ScaleOrdinal;
	private Integer q4ScaleOrdinal;
	private String y1ItemText;
	private String q4ItemText;
	private LocalDateTime answeredAt;
}
