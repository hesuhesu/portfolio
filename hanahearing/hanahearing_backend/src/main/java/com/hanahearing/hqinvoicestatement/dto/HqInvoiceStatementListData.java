package com.hanahearing.hqinvoicestatement.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class HqInvoiceStatementListData {

	@Schema(description = "청구서 ID")
	private Long hqInvoiceStatementId;

	@Schema(description = "가맹점 ID")
	private Long franchiseId;

	@Schema(description = "가맹점 이름")
	private String centerName;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "청구서 제목")
	private String invoiceName;

	@Schema(description = "청구 대상 월(해당 월의 1일)")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate statementMonth;


}
