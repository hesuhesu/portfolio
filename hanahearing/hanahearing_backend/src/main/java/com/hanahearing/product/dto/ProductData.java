package com.hanahearing.product.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ProductData {

	@Schema(description = "상품 ID")
	private Long productId;
	@Schema(description = "상품 코드")
	private String productCode;
	@Schema(description = "상품 카테고리 ID")
	private Integer categoryId;
	@Schema(description = "상품 카테고리명")
	private String categoryName;
	@Schema(description = "제조사 ID")
	private Integer manufacturerId;
	@Schema(description = "제조사명")
	private String manufacturerName;
	@Schema(description = "플랫폼 ID")
	private Integer platformId;
	@Schema(description = "플랫폼명")
	private String platformName;
	@Schema(description = "상품명")
	private String productName;
	@Schema(description = "H본부가)")
	private Long hqPrice;
	@Schema(description = "PH지점가")
	private Long phPrice;
	@Schema(description = "G지점가")
	private Long franchisePrice;
	@Schema(description = "S지점가")
	private Long newFranchisePrice;
	@Schema(description = "SP1지점가")
	private Long specialPrice1;
	@Schema(description = "SP2지점가")
	private Long specialPrice2;
	@Schema(description = "프로모션가")
	private Long promotionPrice;
	@Schema(description = "프로모션 여부")
	private boolean isPromotion;
	@Schema(description = "프로모션 적용 시작일")
	private LocalDate promotionStartDate;
	@Schema(description = "프로모션 적용 종료일")
	private LocalDate promotionEndDate;
	@Schema(description = "제조사 프로모션 여부")
	private boolean isManufacturerPromotion;
	@Schema(description = "제조사 프로모션가")
	private Long manufacturerPromotionPrice;
	@Schema(description = "제조사 프로모션 적용 시작일")
	private LocalDate manufacturerPromotionStartDate;
	@Schema(description = "제조사 프로모션 적용 종료일")
	private LocalDate manufacturerPromotionEndDate;
	@Schema(description = "최종 수정 일자", example = "YYYY-MM-DD")
	private LocalDate updatedAt;
	@Schema(description = "판매중/단종", example = "true/false")
	private Boolean available;
	@Schema(description = "보조금 가능 여부")
	private Boolean canSubsidy;

	@Schema(description = "종류")
	private String hearingAidTypeKor;
	@Schema(description = "종류명")
	private String hearingAidTypeKorName;
	@Schema(description = "형태")
	private String hearingAidType;
	@Schema(description = "형태명")
	private String hearingAidTypeName;
	@Schema(description = "배터리 종류")
	private String battery;
	@Schema(description = "배터리 종류명")
	private String batteryName;
	@Schema(description = "보증 기간")
	private Integer warrantyPeriod;
	@Schema(description = "출력")
	private String hearingAidOutput;
	@Schema(description = "출력명")
	private List<String> hearingAidOutputNameList;
	@Schema(description = "시리얼번호")
	private List<String> serialNumberList;

	// 마진율 — *Margin = 본부가(원가) 기준, *PromotionCostMargin = H프로모션가 기준
	@Schema(description = "PH지점가 원가 마진율")
	private Double phPriceMargin;
	@Schema(description = "G지점가 원가 마진율")
	private Double franchisePriceMargin;
	@Schema(description = "S지점가 원가 마진율")
	private Double newFranchisePriceMargin;
	@Schema(description = "SP지점가1 원가 마진율")
	private Double specialPrice1Margin;
	@Schema(description = "SP지점가2 원가 마진율")
	private Double specialPrice2Margin;
	@Schema(description = "S프로모션가 원가 마진율")
	private Double promotionPriceMargin;
	@Schema(description = "제조사 프로모션가 원가 마진율(본부가 대비)")
	private Double manufacturerPromotionPriceMargin;

	@Schema(description = "PH지점가 프로모션 마진율(H프로 원가 기준)")
	private Double phPricePromotionCostMargin;
	@Schema(description = "G지점가 프로모션 마진율(H프로 원가 기준)")
	private Double franchisePricePromotionCostMargin;
	@Schema(description = "S지점가 프로모션 마진율(H프로 원가 기준)")
	private Double newFranchisePricePromotionCostMargin;
	@Schema(description = "SP지점가1 프로모션 마진율(H프로 원가 기준)")
	private Double specialPrice1PromotionCostMargin;
	@Schema(description = "SP지점가2 프로모션 마진율(H프로 원가 기준)")
	private Double specialPrice2PromotionCostMargin;
	@Schema(description = "S프로모션가 프로모션 마진율(H프로 원가 기준)")
	private Double promotionPricePromotionCostMargin;
}
