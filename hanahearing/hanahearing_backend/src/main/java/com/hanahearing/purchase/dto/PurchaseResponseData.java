package com.hanahearing.purchase.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Transient;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "매입 조회 Response 데이터")
public class PurchaseResponseData {

	@Schema(description = "매입 ID")
	private Integer purchaseId;
	@Schema(description = "센터 ID")
	private Integer franchiseId;
	@Schema(description = "센터명")
	private String franchiseName;
	@Schema(description = "매입명", example = "온라인 광고비")
	private String purchaseName; // 매입명
	@Schema(description = "매입 종류", example = "인건비, 임대료, 운영비, 기기 및 장비, 마케팅 및 광고비, 통신비, 기타, 세금 및 보험")
	private Integer purchaseType;
	@Schema(description = "매입 종류명", example = "1-인건비, 2-임대료, 3-운영비, 4-기기 및 장비, 5-마케팅 및 광고비, 6-통신비, 7-기타, 8-세금 및 보험")
	@Transient
	private String purchaseTypeName;
	@Schema(description = "내용", example = "온라인 마케팅 비용")
	private String content;
	@Schema(description = "금액(원)")
	private Long totalAmount;
	@Schema(description = "매입 일자", example = "YYYY-MM-DD")
	private LocalDate occurredAt;

}
