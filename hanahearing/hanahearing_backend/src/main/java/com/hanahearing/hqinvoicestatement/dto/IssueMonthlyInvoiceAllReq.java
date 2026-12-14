package com.hanahearing.hqinvoicestatement.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class IssueMonthlyInvoiceAllReq {

	@Schema(description = "발행 대상 월(해당 월의 1일로 처리) - 예: 2025-08-01")
	@NotNull
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate statementMonth;

	@Schema(description = "비고(선택)")
	private String remark;


}
