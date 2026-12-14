package com.hanahearing.taxinvoice.dto;


import io.swagger.v3.oas.annotations.media.Schema;
import lombok.Data;

@Data
public class InvoicePartyReq {


	@Schema(description = "사업자등록번호 (숫자만 10자리)", example = "1234567890")
	private String corpNum;

	@Schema(description = "종사업장번호 (4자리 숫자 또는 공백)", example = "0001")
	private String taxRegID;

	@Schema(description = "회사명 또는 상호", example = "홍길동상사")
	private String corpName;

	@Schema(description = "대표자명", example = "홍길동")
	private String ceoName;

	@Schema(description = "사업장 주소", example = "서울특별시 중구 세종대로 100")
	private String addr;

	@Schema(description = "종목", example = "의료기기 도소매")
	private String bizClass;

	@Schema(description = "업태", example = "도매 및 소매업")
	private String bizType;

	@Schema(description = "바로빌에 등록된 사용자 아이디 (선택)", example = "testuser01")
	private String contactID;

	@Schema(description = "담당자 이름", example = "이담당")
	private String contactName;

	@Schema(description = "전화번호", example = "02-1234-5678")
	private String tel;

	@Schema(description = "휴대폰번호", example = "010-1234-5678")
	private String hp;

	@Schema(description = "이메일 주소", example = "test@company.com")
	private String email;

	@Schema(description = "관리번호 (세금계산서 식별용)", example = "TAX-20240515-001")
	private String mgtNum;

}
