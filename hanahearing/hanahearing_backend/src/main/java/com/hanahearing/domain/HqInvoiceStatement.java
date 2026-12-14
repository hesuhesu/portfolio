package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class HqInvoiceStatement {

	@Schema(description = "청구서 ID")
	private Long hqInvoiceStatementId;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "청구 대상 월(해당 월의 1일)")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate statementMonth;

	@Schema(description = "총 금액")
	private Long totalAmount;

	@Schema(description = "총 수량")
	private Integer totalQuantity;

	@Schema(description = "청구서 납부 여부")
	private Boolean paidFlag;

	@Schema(description = "납부일시")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime paidAt;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "삭제 여부")
	private Boolean deleteFlag;

	@Schema(description = "발행일시")
	@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
	private LocalDateTime issuedAt;

}
