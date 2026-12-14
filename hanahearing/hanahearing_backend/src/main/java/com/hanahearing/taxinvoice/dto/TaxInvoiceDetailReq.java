package com.hanahearing.taxinvoice.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class TaxInvoiceDetailReq {

	@Schema(description = "가맹점 id", example = "0")
	private int franchiseId;

//	@Schema(description = "사업자등록번호 ( - 제외 숫자만 10자리)", example = "1234567890")
//	private String corpNum;

	@Schema(description = "국세청 승인번호")
	private String ntssendKey;


}
