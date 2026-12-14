package com.hanahearing.domain;

import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 일괄적용 대상 상품 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductBulkUpdateTarget {

	private Long productBulkUpdateTargetId;
	private Long productBulkUpdateId;
	private Long productId;
	private String productCode;
	private String productName;
	/** 상세 조회 시 product JOIN 보강 (응답 전용) */
	private String manufacturerName;
	private String categoryName;
	private String platformName;
	private Boolean canSubsidy;
	/** product 현재 스냅샷 — beforeFields 조립용 (응답 전용, 스키마 변경 없음) */
	private String liveProductName;
	private Long hqPrice;
	private Long phPrice;
	private Long franchisePrice;
	private Long newFranchisePrice;
	private Long specialPrice1;
	private Long specialPrice2;
	private Long promotionPrice;
	private Boolean promotion;
	private LocalDate promotionStartDate;
	private LocalDate promotionEndDate;
	private Boolean manufacturerPromotion;
	private Long manufacturerPromotionPrice;
	private LocalDate manufacturerPromotionStartDate;
	private LocalDate manufacturerPromotionEndDate;
	private String status;
	private String errorCode;
	private String errorMessage;
	private LocalDateTime appliedAt;
}
