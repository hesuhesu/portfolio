package com.hanahearing.product.bulkupdate.support;

import com.hanahearing.domain.Product;
import com.hanahearing.domain.ProductBulkUpdateTarget;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateFieldItem;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * 상세 응답용 적용 전 필드 조립.
 * product JOIN 현재값 기준, change_log.before_value가 있으면 덮어쓴다. (스키마 변경 없음)
 */
public final class ProductBulkUpdateBeforeFieldSupport {

	private ProductBulkUpdateBeforeFieldSupport() {
	}

	public static List<ProductBulkUpdateFieldItem> buildBeforeFields(
			ProductBulkUpdateTarget target,
			Map<String, String> changeLogBeforeByFieldKey
	) {
		Product live = toLiveProductSnapshot(target);
		List<ProductBulkUpdateFieldItem> beforeFields = new ArrayList<>();
		for (ProductBulkUpdateFieldDefinitions.Field field : ProductBulkUpdateFieldDefinitions.Field.values()) {
			String fieldKey = field.getFieldKey();
			String value = null;
			if (changeLogBeforeByFieldKey != null && changeLogBeforeByFieldKey.containsKey(fieldKey)) {
				value = changeLogBeforeByFieldKey.get(fieldKey);
			} else {
				value = ProductBulkUpdateFieldValueApplier.readAsString(live, fieldKey);
			}
			if (value == null || value.isBlank()) {
				continue;
			}
			beforeFields.add(ProductBulkUpdateFieldItem.builder()
					.fieldKey(fieldKey)
					.fieldValue(value)
					.valueType(field.getValueTypeName())
					.build());
		}
		return beforeFields;
	}

	/** JOIN 컬럼 → Product (FieldDefinitions reader 재사용) */
	static Product toLiveProductSnapshot(ProductBulkUpdateTarget target) {
		return Product.builder()
				.productId(target.getProductId())
				.productName(target.getLiveProductName() != null
						? target.getLiveProductName()
						: target.getProductName())
				.hqPrice(target.getHqPrice())
				.phPrice(target.getPhPrice())
				.franchisePrice(target.getFranchisePrice())
				.newFranchisePrice(target.getNewFranchisePrice())
				.specialPrice1(target.getSpecialPrice1())
				.specialPrice2(target.getSpecialPrice2())
				.promotionPrice(target.getPromotionPrice())
				.promotion(target.getPromotion())
				.promotionStartDate(target.getPromotionStartDate())
				.promotionEndDate(target.getPromotionEndDate())
				.manufacturerPromotion(target.getManufacturerPromotion())
				.manufacturerPromotionPrice(target.getManufacturerPromotionPrice())
				.manufacturerPromotionStartDate(target.getManufacturerPromotionStartDate())
				.manufacturerPromotionEndDate(target.getManufacturerPromotionEndDate())
				.build();
	}
}
