package com.hanahearing.taxinvoice.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class BarobillInfoRes {

	@Schema(description = "프랜차이즈 바로빌 ID")
	private Integer franchiseBarobillId;

	@Schema(description = "프랜차이즈 ID")
	private Integer franchiseId;

	@Schema(description = "바로빌 유저 ID")
	private String barobillContactId;

	@Schema(description = "바로빌 사업자 번호")
	private String barobillCorpNum;


	@Schema(description = "바로빌 인증키")
	private String barobillCertKey;

	@Schema(description = "바로빌 담당자 명")
	private String barobillContactName;

}
