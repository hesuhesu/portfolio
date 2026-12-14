package com.hanahearing.van.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.sql.Timestamp;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Schema(description = "매출 결제 히스토리 삽입 req")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InsertSalesPurchaseHistoryData {

	@Schema(description = "판매 히스토리 ID", hidden = true)
	private Long salesPurchaseHistoryId;

	@Schema(description = "가맹점 ID (본부는 NULL)")
	private Long franchiseId;

	@Schema(description = "매출입 유형(SALES/PERCHASE)")
	private Integer type;

	@Schema(description = "상세(판매/수리/마케팅 및 광고비)")
	private String details;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "상세 내역이 저장된 참조 테이블명")
	private String refTableName;

	@Schema(description = "참조 테이블의 PK")
	private Long refTablePk;

	@Schema(description = "금액")
	private Double totalAmount;

	@Schema(description = "영세 결제액")
	private Double paidAmountNoTax;

	@Schema(description = "과세 결제액")
	private Double paidAmountTax;

	@Schema(description = "매출입 발생 일시")
	private Timestamp occurredAt;

	@Schema(description = "결제 방법 - 1: 신용카드, 2: 현금")
	private Integer paymentType;

	@Schema(description = "사용자ID")
	private Integer registeredBy;

	@Schema(description = "할부개월")
	private String installmentMonth;

	@Schema(description = "승인번호")
	private String approvalNo;

	@Schema(description = "고유번호")
	private String uniqueNo;
}
