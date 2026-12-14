package com.hanahearing.newstatistics.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "가맹점별 본사 납품 모니터링 데이터")
public class HqMonitoringItem {

	@Schema(description = "가맹점 ID", example = "1")
	private Long franchiseId;

	@Schema(description = "가맹점명", example = "강남점")
	private String franchiseName;

	@Schema(description = "고객 판매 매출 (판매, 수리, 체험)", example = "11000000")
	private Long customerSales;

	@Schema(description = "본사 물류 납품액 (합계)", example = "3300000")
	private Long hqDeliveryAmount;

	@Schema(description = "본사 매입률 (금액기준, %)", example = "30.00")
	private BigDecimal hqPurchaseRate;

	@Schema(description = "ASP (평균단가)", example = "1833333")
	private BigDecimal asp;

	@Schema(description = "본사 납품 수량", example = "5")
	private Integer hqDeliveryQty;

	@Schema(description = "고객 판매 수량", example = "6")
	private Integer customerSaleQty;

	@Schema(description = "본사 납품비율 (수량기준, %)", example = "83.33")
	private BigDecimal hqDeliveryRate;

	@Schema(description = "상태 (정상/주의/위험)", example = "정상")
	private String status;

	@Schema(description = "순위 (본사 납품비율 높은 순)", example = "1")
	private Integer monitoringRank;
}
