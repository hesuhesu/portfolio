package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import lombok.Data;

@Data
public class ProductDetailView {

	@Schema(description = "상품 ID")
	private Integer productId;

	@Schema(description = "상품 코드")
	private String productCode;

	@Schema(description = "상품 카테고리 ID")
	private Integer productCategoryId;

	@Schema(description = "카테고리 이름")
	private String categoryName;

	@Schema(description = "제조사 ID")
	private Integer manufacturerId;

	@Schema(description = "제조사 이름")
	private String manufacturerName;

	@Schema(description = "플랫폼 ID")
	private Integer platformId;

	@Schema(description = "플랫폼 이름")
	private String platformName;

	@Schema(description = "상품 이름")
	private String productName;

	@Schema(description = "마진율")
	private BigDecimal marginRate;

	@Schema(description = "마진 금액")
	private Long marginAmount;

	@Schema(description = "자체 브랜드 여부")
	private Boolean isOwnBrand;

	@Schema(description = "비고")
	private String remarks;

	@Schema(description = "세금 유형")
	private String taxType;

	@Schema(description = "등록일")
	private LocalDate registrationDate;

	@Schema(description = "본사 가격")
	private Long hqPrice;

	@Schema(description = "가맹점 가격")
	private Long franchisePrice;

	@Schema(description = "신규 가맹점 가격")
	private Long newFranchisePrice;

	@Schema(description = "특가 1")
	private Long specialPrice1;

	@Schema(description = "특가 2")
	private Long specialPrice2;

	@Schema(description = "프로모션 가격")
	private Long promotionPrice;

	@Schema(description = "프로모션 여부")
	private Boolean isPromotion;

	@Schema(description = "프로모션 적용 시작일")
	private LocalDate promotionStartDate;

	@Schema(description = "프로모션 적용 종료일")
	private LocalDate promotionEndDate;

	@Schema(description = "판매 가능 여부")
	private Boolean isAvailable;

	@Schema(description = "삭제 여부")
	private Boolean isDeleted;

	@Schema(description = "보조금 가능 여부")
	private Boolean canSubsidy;

	@Schema(description = "재고 수량")
	private Long stockQuantity;

	@Schema(description = "시리얼 번호 목록")
	private List<String> serialNumberList;

	@Schema(description = "수정일")
	private LocalDateTime updatedAt;

	@Schema(description = "규격 명칭")
	private String standardName;

	@Schema(description = "보청기 출력")
	private String hearingAidOutput;

	@Schema(description = "보청기 출력")
	private List<String> hearingAidOutputName;

	@Schema(description = "보청기 종류")
	private String hearingAidType;

	@Schema(description = "보청기 종류")
	private String hearingAidTypeName;

	@Schema(description = "충전 방식")
	private String chargingType;

	@Schema(description = "배터리 정보")
	private String battery;

	@Schema(description = "배터리 텍스트 값")
	private String batteryName;

	@Schema(description = "보증 기간")
	private Integer warrantyPeriod;

	@Schema(description = "상품 단위")
	private String productUnit;

	@Schema(description = "설명")
	private String description;

	@Schema(description = "스펙 정보")
	private String spec;

	@Schema(description = "사용 설명서")
	private String manual;

	@Schema(description = "보청기 종류 (한글)")
	private String hearingAidTypeKor;

	@Schema(description = "채널 정보")
	private String channel;

	@Schema(description = "PH 지점가")
	private Long phPrice;
}
