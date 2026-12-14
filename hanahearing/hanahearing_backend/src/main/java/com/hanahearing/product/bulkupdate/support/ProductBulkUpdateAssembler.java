package com.hanahearing.product.bulkupdate.support;

import com.hanahearing.domain.ProductBulkUpdateField;
import com.hanahearing.domain.ProductBulkUpdateTarget;
import com.hanahearing.domain.ProductBulkUpdateTargetField;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateFieldItem;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateTargetItem;
import com.hanahearing.product.bulkupdate.mapper.ProductBulkUpdateMapper;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

/** 일괄적용 DTO ↔ 엔티티 변환 및 대상·필드 저장 */
@Component
@RequiredArgsConstructor
public class ProductBulkUpdateAssembler {

	private final ProductBulkUpdateMapper productBulkUpdateMapper;

	public ProductBulkUpdateFieldItem toFieldItem(ProductBulkUpdateField field) {
		return toFieldItem(field.getFieldKey(), field.getFieldValue(), field.getValueType());
	}

	public ProductBulkUpdateFieldItem toFieldItem(ProductBulkUpdateTargetField field) {
		return toFieldItem(field.getFieldKey(), field.getFieldValue(), field.getValueType());
	}

	public ProductBulkUpdateFieldItem toFieldItem(String fieldKey, String fieldValue, String valueType) {
		return ProductBulkUpdateFieldItem.builder()
				.fieldKey(fieldKey)
				.fieldValue(fieldValue)
				.valueType(valueType)
				.build();
	}

	public ProductBulkUpdateTargetItem toTargetItem(
			ProductBulkUpdateTarget target,
			List<ProductBulkUpdateTargetField> targetFields
	) {
		return toTargetItem(target, targetFields, List.of());
	}

	public ProductBulkUpdateTargetItem toTargetItem(
			ProductBulkUpdateTarget target,
			List<ProductBulkUpdateTargetField> targetFields,
			List<ProductBulkUpdateFieldItem> beforeFields
	) {
		return ProductBulkUpdateTargetItem.builder()
				.productId(target.getProductId())
				.productCode(target.getProductCode())
				.productName(target.getProductName())
				.manufacturerName(target.getManufacturerName())
				.categoryName(target.getCategoryName())
				.platformName(target.getPlatformName())
				.canSubsidy(target.getCanSubsidy())
				.status(target.getStatus())
				.errorCode(target.getErrorCode())
				.errorMessage(target.getErrorMessage())
				.appliedAt(target.getAppliedAt())
				.fields(targetFields.stream().map(this::toFieldItem).toList())
				.beforeFields(beforeFields == null ? List.of() : beforeFields)
				.build();
	}

	public List<ProductBulkUpdateTargetField> toTargetFieldEntities(List<ProductBulkUpdateFieldItem> fieldItems) {
		return fieldItems.stream()
				.map(item -> ProductBulkUpdateTargetField.builder()
						.fieldKey(item.getFieldKey())
						.fieldValue(item.getFieldValue())
						.valueType(item.getValueType())
						.build())
				.toList();
	}

	public void saveTargetsWithFields(
			Long productBulkUpdateId,
			List<ProductBulkUpdateTargetItem> targetItems
	) {
		int savedCount = 0;
		for (ProductBulkUpdateTargetItem item : targetItems) {
			ProductBulkUpdateTarget target = ProductBulkUpdateTarget.builder()
					.productBulkUpdateId(productBulkUpdateId)
					.productId(item.getProductId())
					.productCode(item.getProductCode())
					.productName(item.getProductName())
					.status("PENDING")
					.build();
			productBulkUpdateMapper.insertProductBulkUpdateTarget(target);
			productBulkUpdateMapper.insertProductBulkUpdateTargetFields(
					target.getProductBulkUpdateTargetId(),
					toTargetFieldEntities(item.getFields()));
			savedCount++;
		}
		productBulkUpdateMapper.updateProductBulkUpdateTotalCount(productBulkUpdateId, savedCount);
	}
}
