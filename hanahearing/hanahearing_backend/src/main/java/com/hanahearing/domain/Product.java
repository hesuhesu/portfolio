package com.hanahearing.domain;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Product {

	@Schema(description = "상품ID")
	private Long productId;

	@Schema(description = "상품분류(카테고리ID)")
	private int categoryId;

	@Schema(description = "상품명")
	private String productName;

    @Schema(description = "상품명(한글)")
    private String productNameKor;

	@Schema(description = "상품코드")
	private String productCode;

	@Schema(description = "제조사ID")
	private int manufacturerId;

	@Schema(description = "플랫폼 ID")
	private int platformId;

	@Schema(description = "마진율")
	private Double marginRate;

	@Schema(description = "마진액")
	private Long marginAmount;

	@Schema(description = "자사 상품 여부\n1 - 자사 상품\n0 - 타사 상품")
	private Boolean ownBrand;

	@Schema(description = "비고")
	private String remarks;

	@Schema(description = "반품가능 개월 수")
	private Integer returnableMonths;

	@Schema(description = "Z - 영세\nT - 과세")
	private String taxType;

	@Schema(description = "제품 등록일")
	private LocalDate registrationDate;

	@Schema(description = "판매중/단종 여부")
	private Boolean available;

	@Schema(description = "상품 삭제 여부")
	private Boolean deleted = false;

	@Schema(description = "프로모션 여부")
	private Boolean promotion;

	@Schema(description = "본부가, 이게 제조사에서 본부가 가져오는 가격")
	private Long hqPrice;

	@Schema(description = "PH지점가")
	private Long phPrice;

	@Schema(description = "기존지점가")
	private Long franchisePrice;

	@Schema(description = "신규지점가")
	private Long newFranchisePrice;

	@Schema(description = "특별가1")
	private Long specialPrice1;

	@Schema(description = "특별가2")
	private Long specialPrice2;

	@Schema(description = "프로모션가")
	private Long promotionPrice;

	@Schema(description = "프로모션 적용 시작일(포함). NULL이면 하한 없음")
	private LocalDate promotionStartDate;

	@Schema(description = "프로모션 적용 종료일(포함). NULL이면 상한 없음")
	private LocalDate promotionEndDate;

	@Schema(description = "제조사 프로모션 여부")
	private Boolean manufacturerPromotion;

	@Schema(description = "제조사 프로모션가")
	private Long manufacturerPromotionPrice;

	@Schema(description = "제조사 프로모션 적용 시작일(포함). NULL이면 하한 없음")
	private LocalDate manufacturerPromotionStartDate;

	@Schema(description = "제조사 프로모션 적용 종료일(포함). NULL이면 상한 없음")
	private LocalDate manufacturerPromotionEndDate;

	@Schema(description = "최종 수정일")
	private LocalDate updatedAt;

	@Schema(description = "보조금 대상 여부")
	private Boolean canSubsidy;

	@Schema(description = "표준코드")
	private String stdCode;

	@Schema(description = "추가 검색어")
	private String alias;

	@Schema(description = "주문 필요 여부")
	private Boolean orderRequired;
}
