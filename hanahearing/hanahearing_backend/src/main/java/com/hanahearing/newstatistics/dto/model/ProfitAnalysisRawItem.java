package com.hanahearing.newstatistics.dto.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * 손익분석 차트용 Mapper 반환 DTO (division 구분 전 원시 데이터).
 * Service 계층에서 division(a/b/c)별로 최종 지표를 계산.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProfitAnalysisRawItem {

	private String period;

	/** HH 직영점 end-user 매출 (Division B 매출) */
	private Long bSales;

	/** 가맹점 납품가 합 (Division A 매출 일부) */
	private Long aDeliveryPrice;

	/** 가맹점 로열티 합 (Division A 매출 일부, 세금포함값) */
	private Long aRoyalty;

	/** 가맹점 H가 합 via product.hq_price (Division A 비용) */
	private Long aHCost;

	/** 직영점 H가 합 via purchase_unit_price (Division B 비용) */
	private Long bHCost;

	/** franchise_code='H' 비용 합 (Division A 판관비) */
	private Long aCost;

	/** franchise_code='HH' 비용 합 (Division B 판관비) */
	private Long bCost;

	/** franchise_code='H' CMS 합 (Division A 매출 항목) */
	private Long aCms;
}
