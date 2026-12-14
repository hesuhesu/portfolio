package com.hanahearing.hqinvoice.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class UpdateHqInvoiceReq {

	@Schema(description = "본부 청구 ID(PK)")
	private Integer hqInvoiceId;

	@Schema(description = "브랜드")
	private String brand;

	@Schema(description = "청구 내용", required = true)
	private String content;

	@Schema(description = "수량", example = "0")
	private Integer quantity;

	@Schema(description = "금액", example = "0")
	private Long amount;

	@Schema(description = "비고")
	private String remark;

}
