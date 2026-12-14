package com.hanahearing.domain;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class BankCode {

	@Schema(description = "은행 코드 ID")
	private Long bankCodeId;

	@Schema(description = "은행 코드")
	private String code;

	@Schema(description = "은행명(기관명)")
	private String name;

	@Schema(description = "환불 은행 코드")
	private String refundBankCode;

	@Schema(description = "환불 은행명(기관명)")
	private String refundBankName;

}
