package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "바로빌 세금계산서 목록 캐시")
public class BarobillTaxInvoiceList {

	@Schema(description = "PK")
	private Long id;

	@Schema(description = "사업자번호(하이픈 제거)")
	private String barobillCorpNum;

	@Schema(description = "1=매출, 2=매입")
	private Integer listType;

	@Schema(description = "세금계산서 관리키")
	private String mgtKey;

	@Schema(description = "발행일자(API 형식)")
	private String issueDt;

	@Schema(description = "작성일자(API 형식)")
	private String writeDate;

	@Schema(description = "수취자 상호")
	private String invoiceeCorpName;

	@Schema(description = "API 응답 항목 전체 JSON")
	private String payload;
}
