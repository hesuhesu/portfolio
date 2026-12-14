package com.hanahearing.hqinvoicestatement.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class IssueMonthlyInvoiceSingleReq {

	@Schema(description = "가맹점 ID")
	@NotNull
	private Long franchiseId;

	@Schema(description = "발행 대상 월(해당 월의 1일로 처리)")
	@NotNull
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate statementMonth;

	@Schema(description = "비고(선택)")
	private String remark;

}
