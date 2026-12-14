package com.hanahearing.orders.dto;

import com.hanahearing.common.utils.PromotionPriceApplicator;
import com.hanahearing.domain.Franchise;
import com.hanahearing.domain.ProductDetailView;
import com.hanahearing.orders.strategy.FranchisePriceStrategy;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@AllArgsConstructor
@Builder
public class ProductViewForOrdersData {

	@Schema(description = "PK", example = "")
	private Integer productId;

	@Schema(description = "모델명", example = "")
	private String productName;

	@Schema(description = "형태", example = "")
	private String hearingAidType;

	private String hearingAidTypeName;

	@Schema(description = "채널", example = "")
	private String channel;

	@Schema(description = "출력", example = "")
	private String hearingAidOutput;

	private List<String> hearingAidOutputName;

	@Schema(description = "배터리", example = "")
	private String battery;

	@Schema(description = "배터리 텍스트 값", example = "")
	private String batteryName;

	@Schema(description = "보증", example = "")
	private Integer warrantyPeriod;

	@Schema(description = "소비자 가격(원)", example = "")
	private Long productPrice;

	@Schema(description = "프로모션 진행 여부", example = "")
	private boolean isPromotion;

	@Schema(description = "프로모션 표시: 진행중 또는 미표시(-)")
	private String promotionData;

	@Schema(description = "프로모션 적용 시작일(포함)")
	private LocalDate promotionStartDate;

	@Schema(description = "프로모션 적용 종료일(포함)")
	private LocalDate promotionEndDate;

	@Schema(description = "상품 코드")
	private String productCode;

	@Schema(description = "제조사 ID")
	private Integer manufacturerId;

	@Schema(description = "제조사 이름")
	private String manufacturerName;

	@Schema(description = "종류 ID")
	private Integer productCategoryId;

	@Schema(description = "종류명")
	private String productCategoryName;

	@Schema(description = "분류명")
	private String hearingAidTypeKor;

	@Schema(description = "재고")
	private Long stockQuantity;

	@Schema(description = "주문서 필요 여부")
	private Boolean isOrderDocumentNeeded;

	@Schema(description = "브랜드(플랫폼)명")
	private String platformName;

	@Schema(description = "세금 유형")
	private String taxType;

	public static ProductViewForOrdersData fromView(Franchise franchise,
			ProductDetailView productDetailView) {
		long calculatedPrice  = FranchisePriceStrategy
				.fromCode(franchise.getFranchiseCode())
				.calculate(franchise, productDetailView);
		long tierPrice = Objects.requireNonNullElse(calculatedPrice , 0L);

		LocalDate today = LocalDate.now();
		long productPrice = PromotionPriceApplicator.resolveProductPrice(
				franchise.getFranchiseCode(),
				productDetailView.getIsPromotion(),
				productDetailView.getPromotionPrice(),
				productDetailView.getPromotionStartDate(),
				productDetailView.getPromotionEndDate(),
				tierPrice,
				today);

		return ProductViewForOrdersData.builder()
				.productId(productDetailView.getProductId())
				.productName(productDetailView.getProductName())
				.hearingAidType(productDetailView.getHearingAidType())
				.hearingAidTypeName(productDetailView.getHearingAidTypeName())
				.channel(productDetailView.getChannel())
				.hearingAidOutput(productDetailView.getHearingAidOutput())
				.hearingAidOutputName(productDetailView.getHearingAidOutputName())
				.battery(productDetailView.getBattery())
				.batteryName(productDetailView.getBatteryName())
				.warrantyPeriod(productDetailView.getWarrantyPeriod())
				.productPrice(productPrice)
				.isPromotion(productDetailView.getIsPromotion())
				.promotionData(promotionDisplayLabel(productDetailView, today))
				.promotionStartDate(productDetailView.getPromotionStartDate())
				.promotionEndDate(productDetailView.getPromotionEndDate())
				.productCode(productDetailView.getProductCode())
				.manufacturerId(productDetailView.getManufacturerId())
				.manufacturerName(productDetailView.getManufacturerName())
				.productCategoryId(productDetailView.getProductCategoryId())
				.productCategoryName(productDetailView.getCategoryName())
				.hearingAidTypeKor(productDetailView.getHearingAidTypeKor())
				.stockQuantity(productDetailView.getStockQuantity())
				.isOrderDocumentNeeded(
						(Objects.nonNull(productDetailView.getHearingAidTypeKor()) &&
								productDetailView.getHearingAidTypeKor().contains("귓속형")) ||
								(Objects.nonNull(productDetailView.getHearingAidTypeKor()) &&
										productDetailView.getHearingAidTypeKor().contains("B")) ||
								(Objects.nonNull(productDetailView.getCategoryName()) &&
										productDetailView.getCategoryName().contains("이어몰드"))
				)
				.platformName(productDetailView.getPlatformName())
				.taxType(productDetailView.getTaxType())
				.build();
	}

	public static List<ProductViewForOrdersData> fromViews(Franchise franchise,
			List<ProductDetailView> productDetailViewList) {
		List<ProductViewForOrdersData> productViewForOrdersDataList = new ArrayList<>();
		for (ProductDetailView productDetailView : productDetailViewList) {
			productViewForOrdersDataList.add(
					ProductViewForOrdersData.fromView(franchise, productDetailView));
		}
		return productViewForOrdersDataList;
	}

	/** 주문 상품 목록용 프로모션 상태: 진행중 또는 미표시(-) */
	private static String promotionDisplayLabel(ProductDetailView v, LocalDate today) {
		if (!Boolean.TRUE.equals(v.getIsPromotion())) {
			return "-";
		}
		if (!PromotionPriceApplicator.isWithinPromotionPeriod(
				v.getPromotionStartDate(), v.getPromotionEndDate(), today)) {
			return "-";
		}
		return "진행중";
	}
}
