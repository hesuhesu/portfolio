package com.hanahearing.purchase.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.Data;

@Data
@Schema(description = "매입 등록 request DTO")
public class PurchaseRequest {

	@Schema(description = "센터 ID")
	private Integer franchiseId;
	@Schema(description = "매입명", example = "온라인 광고")
	private String purchaseName; // 매입명
	@Schema(description = "매입 종류 코드", example = "1-인건비, 2-임대료, 3-운영비, 4-기기 및 장비, 5-마케팅 및 광고비, 6-통신비, 7-기타, 8-세금 및 보험")
	private Integer purchaseType;
	@Schema(description = "매입 종류명", example = "1-인건비, 2-임대료, 3-운영비, 4-기기 및 장비, 5-마케팅 및 광고비, 6-통신비, 7-기타, 8-세금 및 보험")
	private String purchaseTypeName;
	@Schema(description = "내용", example = "10월 온라인 마케팅 비용")
	private String content;
	@Schema(description = "금액(원)")
	private Long totalAmount;
	@Schema(description = "매입 일자", example = "YYYY-MM-DD")
	private LocalDate occurredAt;
	@Schema(description = "등록 사용자 ID")
	private Integer registeredBy;

}
