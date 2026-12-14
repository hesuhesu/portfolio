package com.hanahearing.taxinvoice.dto;


import com.baroservice.ws.InvoiceParty;
import com.baroservice.ws.TaxInvoiceTradeLineItem;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;
import lombok.Data;

@Data
@Schema(description = "세금계산서 등록 및 발행 요청")
public class RegistTaxInvoiceReq {

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "발행 방향 (1: 정발행, 2: 역발행, 3: 위수탁)")
	private int issueDirection;

	@Schema(description = "세금계산서 유형 (1: 일반, 2: 수정)")
	private int taxInvoiceType;

	@Schema(description = "수정 사유 코드 (수정 세금계산서일 경우 필수)")
	private String modifyCode;

	@Schema(description = "과세 형태 (1: 과세, 2: 영세, 3: 면세)")
	private int taxType;

	@Schema(description = "세액 계산 방식 (1: 일반, 2: 역계산)")
	private int taxCalcType;

	@Schema(description = "영수/청구 구분 (1: 영수, 2: 청구)")
	private int purposeType;

	@Schema(description = "작성일자 (yyyyMMdd)")
	private String writeDate;

	@Schema(description = "공급가액 합계")
	private String amountTotal;

	@Schema(description = "세액 합계")
	private String taxTotal;

	@Schema(description = "총 합계금액")
	private String totalAmount;

	@Schema(description = "현금")
	private String cash;

	@Schema(description = "수표")
	private String chkBill;

	@Schema(description = "어음")
	private String note;

	@Schema(description = "외상/미수금")
	private String credit;

	@Schema(description = "비고1")
	private String remark1;

	@Schema(description = "비고2")
	private String remark2;

	@Schema(description = "비고3")
	private String remark3;

	@Schema(description = "권")
	private String kwon;

	@Schema(description = "호")
	private String ho;

	@Schema(description = "일련번호")
	private String serialNum;

	@Schema(description = "공급자 정보")
	private InvoicePartyReq invoicerParty;

	@Schema(description = "공급받는자 정보")
	private InvoicePartyReq invoiceeParty;

	@Schema(description = "수탁자 정보 (역발행 또는 위수탁일 경우 필수)")
	private InvoicePartyReq brokerParty;

	@Schema(description = "품목 리스트")
	private List<TaxInvoiceTradeLineItem> tradeLineItems;

}
