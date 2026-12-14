package com.hanahearing_mobile.myhearing.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;

/** EMA 월간 리포트 — 회차별 Q1~Y2 응답 */
@Data
public class EmaMonthlyReportRoundRow {

	private Long emaRoundId;
	private Integer dailySequence;
	private LocalDate emaDate;
	private Long q1ItemId;
	/** Q1 선택지 텍스트 — 운영 DB 미착용 판별 */
	private String q1ItemText;
	private Long q2ItemId;
	private Long q3ItemId;
	private Long q4ItemId;
	private Long y1ItemId;
	private Long y2ItemId;
	/** Q2 선택지 텍스트 — 집계 라벨 폴백 */
	private String q2ItemText;
	/** Q3 선택지 텍스트 */
	private String q3ItemText;
	/** Y1·Q4·Y2 척도 텍스트 — 비시드 ID 점수 환산 */
	private String y1ItemText;
	private String q4ItemText;
	private String y2ItemText;
	/** Q4·Y1·Y2 — 질문 내 선택지 순서(1~5), 한글 라벨 DB용 */
	private Integer q4ScaleOrdinal;
	private Integer y1ScaleOrdinal;
	private Integer y2ScaleOrdinal;
	private LocalDateTime answeredAt;
}
