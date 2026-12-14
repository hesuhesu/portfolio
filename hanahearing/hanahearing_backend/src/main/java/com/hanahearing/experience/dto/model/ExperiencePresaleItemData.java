package com.hanahearing.experience.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/** 체험 선결제(재고 미할당) 품목 목록용 DTO */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "체험 선결제상품 항목 데이터")
public class ExperiencePresaleItemData {

	@Schema(description = "체험 ID")
	private Long experienceId;

	@Schema(description = "접수일")
	private LocalDate receiptAt;

	@Schema(description = "체험 시작일")
	private LocalDateTime experienceStartAt;

	@Schema(description = "고객 ID")
	private Long customerId;

	@Schema(description = "고객명")
	private String customerName;
	private String customerAlias;

	@Schema(description = "고객 연락처")
	private String customerPhone;

	@Schema(description = "체험 상세 ID")
	private Long experienceDetailId;

	@Schema(description = "상품 ID")
	private Long productId;

	@Schema(description = "상품명")
	private String productName;

	@Schema(description = "제조사명")
	private String manufacturerName;

	@Schema(description = "귀쪽 방향")
	private String side;

	@Schema(description = "선수금(보증금)")
	private Long depositPrice;

	@Schema(description = "품목 판매가")
	private Long salePrice;

	@Schema(description = "상품 코드")
	private String productCode;

	@Schema(description = "보청기 타입 (한글)")
	private String hearingAidTypeKor;

	@Schema(description = "보청기 타입")
	private String hearingAidType;

	@Schema(description = "상품 가격 (구매 단가용)")
	private Long productPrice;

	private Long hqPrice;
	private Long franchisePrice;
	private Long newFranchisePrice;
	private Long specialPrice1;
	private Long specialPrice2;
	private Long phPrice;
	private Long promotionPrice;
	private Boolean isPromotion;
	private LocalDate promotionStartDate;
	private LocalDate promotionEndDate;

	@Schema(description = "상품 카테고리명")
	private String productCategoryName;

	@Schema(description = "상품 카테고리 ID")
	private Integer productCategoryId;

	@Schema(description = "제조사 ID")
	private Integer manufacturerId;

	@Schema(description = "주문서 작성 필요 여부")
	private Boolean isOrderDocumentNeeded;

	private Integer platformId;
	private String platformName;
}
