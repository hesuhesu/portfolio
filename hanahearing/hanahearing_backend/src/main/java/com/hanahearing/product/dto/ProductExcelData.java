package com.hanahearing.product.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.Date;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductExcelData {

	@Schema(description = "상품 ID")
	private long productId;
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

	// 기본 정보 (11개)
	@Schema(description = "상품명")
	private String productName;
	@Schema(description = "상품 코드")
	private String productCode;
	@Schema(description = "판매중/단종", example = "true/false")
	private Boolean available;
	@Schema(description = "자사 상품 여부", example = "true/false")
	private Boolean ownBrand;
	@Schema(description = "비고")
	private String remarks;
	@Schema(description = "과세/영세", example = "T/Z")
	private String taxType;
	@Schema(description = "등록 일자", example = "YYYY-MM-DD")
	private Date registrationDate;
	@Schema(description = "시리얼 넘버")
	private List<String> serialNumberList;
	@Schema(description = "프로모션 여부")
	private Boolean isPromotion;
	@Schema(description = "최종 수정 일자", example = "YYYY-MM-DD")
	private LocalDate updatedAt;

	// 가격
	@Schema(description = "H본부가")
	private Long hqPrice;
	@Schema(description = "PH지점가")
	private Long phPrice;
	@Schema(description = "S지점가")
	private Long newFranchisePrice;
	@Schema(description = "G지점가")
	private Long franchisePrice;
	@Schema(description = "SP지점가1")
	private Long specialPrice1;
	@Schema(description = "SP지점가2")
	private Long specialPrice2;
	@Schema(description = "프로모션가")
	private Long promotionPrice;

	// 마진율
	@Schema(description = "S지점가 마진율")
	private Double newFranchisePriceMargin;
	@Schema(description = "G지점가 마진율")
	private Double franchisePriceMargin;
	@Schema(description = "SP지점가1 마진율")
	private Double specialPrice1Margin;
	@Schema(description = "SP지점가2 마진율")
	private Double specialPrice2Margin;
	@Schema(description = "PH지점가 마진율")
	private Double phPriceMargin;
	@Schema(description = "프로모션가 마진율")
	private Double promotionPriceMargin;

	// 보청기 외 상품일 경우 여기서부터 값 없음 (9개)
	@Schema(description = "상품 표준명")
	private String standardName;
	@Schema(description = "출력")
	private String hearingAidOutput;
	@Schema(description = "출력명")
	private List<String> hearingAidOutputNameList;
	@Schema(description = "형태(BTE, CIC 등...)")
	private String hearingAidType;
	@Schema(description = "형태(BTE, CIC 등...)명")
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
	@Schema(description = "보증 기간")
	private Integer warrantyPeriod;
	@Schema(description = "상품 단위")
	private String productUnit;
	@Schema(description = "설명")
	private String description;
	@Schema(description = "상세 스펙")
	private String spec;
	@Schema(description = "보조금 대상 여부")
	private Boolean canSubsidy;

}
