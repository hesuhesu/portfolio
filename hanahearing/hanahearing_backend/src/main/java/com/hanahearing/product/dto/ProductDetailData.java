package com.hanahearing.product.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.Date;
import java.util.List;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductDetailData {

	@Schema(description = "상품 ID")
	@Builder.Default
	private long productId = 0L;
	@Schema(description = "상품 카테고리 ID")
	@Builder.Default
	private Integer categoryId = 0;
	@Schema(description = "상품 카테고리명")
	private String categoryName;
	@Schema(description = "제조사 ID")
	@Builder.Default
	private Integer manufacturerId = 0;

	@Schema(description = "제조사명")
	private String manufacturerName;
	@Schema(description = "플랫폼 ID")
	@Builder.Default
	private Integer platformId = 0;
	@Schema(description = "플랫폼명")
	private String platformName;

	@Schema(description = "썸네일 파일 key", hidden = true)
	private String thumbnailFileKey;

	// 기본 정보 (11개)
	@Schema(description = "상품명")
	private String productName;
	private String productNameKor;
	@Schema(description = "상품 코드")
	private String productCode;
	/*    @Schema(description = "마진율")
			private Double marginRate;
			@Schema(description = "마진액")
			private Long marginAmount;*/
	@Schema(description = "판매중/단종", example = "true/false")
	private Boolean available;
	@Schema(description = "자사 상품 여부", example = "true/false")
	private Boolean ownBrand;
	@Schema(description = "비고")
	private String remarks;
	@Schema(description = "반품가능 개월 수")
	private Integer returnableMonths;
	@Schema(description = "과세/영세", example = "T/Z")
	private String taxType;
	@Schema(description = "등록 일자", example = "YYYY-MM-DD")
	private Date registrationDate;
	@Schema(description = "시리얼 넘버")
	private String serialNumberList; // Concatenated serial numbers
	@Schema(description = "재고 수량")
	@Builder.Default
	private Integer stockQuantity = 0;
	@Schema(description = "프로모션 여부")
	private Boolean isPromotion;
	@Schema(description = "보조금 여부")
	private Boolean canSubsidy;
	@Schema(description = "표준코드")
	private String stdCode;
	@Schema(description = "주문 필요 여부. true=필요, false=불필요. null은 필요")
	private Boolean orderRequired;
	@Schema(description = "추가 검색어")
	private String alias;
	@Schema(description = "최종 수정 일자", example = "YYYY-MM-DD")
	private Date updatedAt;

	// 가격
	@Schema(description = "H본부가")
	@Builder.Default
	private Long hqPrice = 0L;
	@Schema(description = "S지점가")
	@Builder.Default
	private Long newFranchisePrice = 0L;
	@Schema(description = "G지점가")
	@Builder.Default
	private Long franchisePrice = 0L;
	@Schema(description = "SP지점가1")
	@Builder.Default
	private Long specialPrice1 = 0L;
	@Schema(description = "SP지점가2")
	@Builder.Default
	private Long specialPrice2 = 0L;
	@Schema(description = "PH지점가")
	@Builder.Default
	private Long phPrice = 0L;
	@Schema(description = "프로모션가")
	@Builder.Default
	private Long promotionPrice = 0L;
	@Schema(description = "프로모션 적용 시작일")
	private LocalDate promotionStartDate;
	@Schema(description = "프로모션 적용 종료일")
	private LocalDate promotionEndDate;
	@Schema(description = "제조사 프로모션 여부")
	private Boolean isManufacturerPromotion;
	@Schema(description = "제조사 프로모션가")
	@Builder.Default
	private Long manufacturerPromotionPrice = 0L;
	@Schema(description = "제조사 프로모션 적용 시작일")
	private LocalDate manufacturerPromotionStartDate;
	@Schema(description = "제조사 프로모션 적용 종료일")
	private LocalDate manufacturerPromotionEndDate;

	// 마진율 — *Margin = 본부가(원가) 기준, *PromotionCostMargin = H프로모션가 기준
	@Schema(description = "S지점가 원가 마진율")
	@Builder.Default
	private Double newFranchisePriceMargin = 0.0;
	@Schema(description = "G지점가 원가 마진율")
	@Builder.Default
	private Double franchisePriceMargin = 0.0;
	@Schema(description = "SP지점가1 원가 마진율")
	@Builder.Default
	private Double specialPrice1Margin = 0.0;
	@Schema(description = "SP지점가2 원가 마진율")
	@Builder.Default
	private Double specialPrice2Margin = 0.0;
	@Schema(description = "PH지점가 원가 마진율")
	@Builder.Default
	private Double phPriceMargin = 0.0;
	@Schema(description = "S프로모션가 원가 마진율")
	@Builder.Default
	private Double promotionPriceMargin = 0.0;
	@Schema(description = "제조사 프로모션가 원가 마진율(본부가 대비)")
	@Builder.Default
	private Double manufacturerPromotionPriceMargin = 0.0;

	@Schema(description = "S지점가 프로모션 마진율(H프로 원가 기준)")
	private Double newFranchisePricePromotionCostMargin;
	@Schema(description = "G지점가 프로모션 마진율(H프로 원가 기준)")
	private Double franchisePricePromotionCostMargin;
	@Schema(description = "SP지점가1 프로모션 마진율(H프로 원가 기준)")
	private Double specialPrice1PromotionCostMargin;
	@Schema(description = "SP지점가2 프로모션 마진율(H프로 원가 기준)")
	private Double specialPrice2PromotionCostMargin;
	@Schema(description = "PH지점가 프로모션 마진율(H프로 원가 기준)")
	private Double phPricePromotionCostMargin;
	@Schema(description = "S프로모션가 프로모션 마진율(H프로 원가 기준)")
	private Double promotionPricePromotionCostMargin;


	// 보청기 외 상품일 경우 여기서부터 값 없음 (9개)
	@Schema(description = "상품 표준명")
	private String standardName;
	@Schema(description = "출력")
	private String hearingAidOutput;
	@Schema(description = "출력명")
	private List<String> hearingAidOutputName;
	@Schema(description = "형태(BTE, CIC 등...)")
	private String hearingAidType;
	@Schema(description = "형태명")
	private String hearingAidTypeName;
	@Schema(description = "종류(귀걸이/귓속형 등..)")
	private String hearingAidTypeKor;
	@Schema(description = "종류(귀걸이/귓속형 등..)명")
	private String hearingAidTypeKorName;
	@Schema(description = "충전 형태(배터리형/충전형)", example = "BA/CH")
	private String chargingType;
	@Schema(description = "충전 형태(배터리형/충전형)명", example = "BA/CH")
	private String chargingTypeName;
	@Schema(description = "배터리 종류")
	private String battery;
	@Schema(description = "배터리 종류명")
	private String batteryName;
	@Schema(description = "보증 기간")
	@Builder.Default
	private Integer warrantyPeriod = 0;

	@Schema(description = "판매일")
	private LocalDate saleDate;

	@Schema(description = "판매 금액")
	private String salePrice;

	@Schema(description = "상품 단위")
	private String productUnit;
	@Schema(description = "설명")
	private String description;
	@Schema(description = "상세 스펙")
	private String spec;
	@Schema(description = "메뉴얼")
	private String manual;

	@Schema(hidden = true)
	private Boolean isDeleted;
}

