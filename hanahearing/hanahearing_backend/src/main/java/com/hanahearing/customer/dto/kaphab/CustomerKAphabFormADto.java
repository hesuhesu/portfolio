package com.hanahearing.customer.dto.kaphab;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** K-APHAB Form A DB 행 (스텝2) */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerKAphabFormADto {

	private Long customerId;
	private String recordDate;
	private String snapshotName;
	private String snapshotGender;
	private LocalDate snapshotBirth;
	private Boolean hearingAidWearing;
	private Short q1;
	private Short q2;
	private Short q3;
	private Short q4;
	private Short q5;
	private Short q6;
	private Short q7;
	private Short q8;
	private Short q9;
	private Short q10;
	private String pdfFileKey;
	private LocalDateTime pdfGeneratedAt;
}
