package com.hanahearing.customer.listeningrecord.dto.model;

import lombok.Data;

/** mo_ema 설문 응답 조회 행 */
@Data
public class CustomerListeningRecordSummaryRow {

	private Long emaId;
	private Integer dailySequence;
	private java.time.LocalDate emaDate;
	private Long questionId;
	private String questionCode;
	private String questionText;
	private Long itemId;
	private String itemText;
}
