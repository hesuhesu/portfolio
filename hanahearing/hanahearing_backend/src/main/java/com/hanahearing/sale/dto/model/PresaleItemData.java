package com.hanahearing.sale.dto.model;

import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "선결제상품 항목 데이터")
public class PresaleItemData {

	@Schema(description = "판매 ID", example = "1")
	private Long saleId;

	@Schema(description = "판매 코드", example = "SALE202501001")
	private String saleCode;

	@Schema(description = "판매일", example = "2025-01-28T10:00:00")
	private LocalDateTime saleDate;

	@Schema(description = "판매 상태", example = "PENDING")
	private String saleStatus;

	@Schema(description = "고객 ID", example = "1")
	private Long customerId;

	@Schema(description = "고객명", example = "김하나")
	private String customerName;
	private String customerAlias;

	@Schema(description = "고객 연락처", example = "010-1234-5678")
	private String customerPhone;

	@Schema(description = "판매 상세 ID", example = "1")
	private Long saleDetailId;

	@Schema(description = "상품 ID", example = "1")
	private Long productId;

	@Schema(description = "상품명", example = "오픈형 보청기")
	private String productName;

	@Schema(description = "제조사명", example = "하나보청")
	private String manufacturerName;

	@Schema(description = "귀쪽 방향", example = "Lt")
	private String side;

	@Schema(description = "판매 가격", example = "1000000")
	private Long salePrice;

	@Schema(description = "결제 금액", example = "500000")
	private Long paidAmount;

	@Schema(description = "미수금", example = "500000")
	private Long unpaidAmount;

	@Schema(description = "상품 코드", example = "MH0111004766")
	private String productCode;

	@Schema(description = "보청기 타입 (한글)", example = "B")
	private String hearingAidTypeKor;

	@Schema(description = "보청기 타입", example = "BTE")
	private String hearingAidType;

	@Schema(description = "상품 가격 (구매 단가용)", example = "250000")
	private Long productPrice;

	@Schema(description = "본사 가격", example = "300000")
	private Long hqPrice;

	@Schema(description = "가맹점 가격", example = "250000")
	private Long franchisePrice;

	@Schema(description = "신규 가맹점 가격", example = "200000")
	private Long newFranchisePrice;

	@Schema(description = "특가 1", example = "180000")
	private Long specialPrice1;

	@Schema(description = "특가 2", example = "170000")
	private Long specialPrice2;

	@Schema(description = "PH 지점가", example = "220000")
	private Long phPrice;

	@Schema(description = "프로모션 가격", example = "150000")
	private Long promotionPrice;

	@Schema(description = "프로모션 진행 여부", example = "false")
	private Boolean isPromotion;

	@Schema(description = "프로모션 적용 시작일")
	private LocalDate promotionStartDate;

	@Schema(description = "프로모션 적용 종료일")
	private LocalDate promotionEndDate;

	@Schema(description = "상품 카테고리명", example = "보청기")
	private String productCategoryName;

	@Schema(description = "상품 카테고리 ID", example = "1")
	private Integer productCategoryId;

	@Schema(description = "제조사 ID", example = "4")
	private Integer manufacturerId;

	@Schema(description = "주문서 작성 필요 여부", example = "true")
	private Boolean isOrderDocumentNeeded;

	@Schema(description = "플랫폼 ID")
	private Integer platformId;

	@Schema(description = "플랫폼 이름")
	private String platformName;
}
