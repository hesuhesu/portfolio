package com.hanahearing.incoming.dto;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class IncomingListRes {

	@Schema(description = "입고 고유 ID")
	private int incomingId;

	@Schema(description = "입고 일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate incomingDate;

	@Schema(description = "담당자")
	private String charge;

	@Schema(description = "입고번호")
	private String incomingCode;


	@Schema(description = "주문번호")
	private String orderCode;

	@Schema(description = "비고")
	private String remark;

	@Schema(description = "센터명")
	private String centerName;

	@Schema(description = "입고 상품 요약 (예: 보청기 A 외 2건)")
	private String productSummary;

}
