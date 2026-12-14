package com.hanahearing.taxinvoice.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class ReadSarTaxInvoiceItemReq {

	@Schema(description = "가맹점 id", example = "0")
	private int franchiseId;

	@Schema(description = "국세청 승인번호")
	private String ntssendKey;

	@Schema(description = "작성일자")
	private String writeDate;

}
