package com.hanahearing.domain;


import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;
import org.springframework.format.annotation.DateTimeFormat;

@Data
public class HqInvoiceStatementItem {

	@Schema(description = "청구서 항목 ID")
	private Long hqInvoiceStatementItemId;

	@Schema(description = "청구서 ID (헤더)")
	private Long hqInvoiceStatementId;

	@Schema(description = "원본 청구 항목 ID(hq_invoice.hq_invoice_id)")
	private Long hqInvoiceId;

	@Schema(description = "유형(ORDER/REPAIR/기타)")
	private String type;

	@Schema(description = "브랜드")
	private String brand;

	@Schema(description = "항목 내용")
	private String content;

	@Schema(description = "수량")
	private Integer quantity;

	@Schema(description = "금액")
	private Long amount;

	@Schema(description = "원본 청구일자")
	@JsonFormat(pattern = "yyyy-MM-dd")
	@DateTimeFormat(pattern = "yyyy-MM-dd")
	private LocalDate invoiceDate;

	@Schema(description = "발행 시점 기준 납부 여부 스냅샷")
	private Boolean paidFlag;


}
