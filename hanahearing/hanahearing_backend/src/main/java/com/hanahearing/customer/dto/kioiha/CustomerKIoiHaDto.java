package com.hanahearing.customer.dto.kioiha;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** K-IOI-HA DB 행 (스텝12) */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerKIoiHaDto {

	private Long customerId;
	private String recordDate;
	private String snapshotName;
	private String snapshotGender;
	private LocalDate snapshotBirth;
	private Short q1;
	private Short q2;
	private Short q3;
	private Short q4;
	private Short q5;
	private Short q6;
	private Short q7;
	private String pdfFileKey;
	private LocalDateTime pdfGeneratedAt;
}
