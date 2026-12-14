package com.hanahearing.purchase.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
@Schema(description = "매출/매입 이력 응답 데이터")
public class SalesPurchaseHistoryData {

	@Schema(description = "매출/매입 이력 ID")
	private Long salesPurchaseHistoryId;

	@Schema(description = "가맹점 ID")
	private Integer franchiseId;

	@Schema(description = "가맹점 이름")
	private String franchiseName;

	@Schema(description = "유형", example = "SALE, PURCHASE")
	private String type;

	@Schema(description = "유형 코드", example = "1-  PURCHASE, 2- SALE")
	private Integer typeCode;

	@Schema(description = "상세 설명", example = "판매, 수리, 마케팅 광고비")
	private String details;

	@Schema(description = "내용")
	private String content;

	@Schema(description = "발생일")
	private LocalDate occurredAt;

	@Schema(description = "총 금액")
	private Long totalAmount;
}
