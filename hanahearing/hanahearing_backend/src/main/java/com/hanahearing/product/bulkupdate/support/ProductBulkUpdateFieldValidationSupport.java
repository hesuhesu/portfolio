package com.hanahearing.product.bulkupdate.support;

import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateFieldItem;
import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateTargetItem;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateFieldDefinitions.Field;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateFieldDefinitions.ValueType;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/** 일괄적용 필드 목록 파싱·프로모션 기간 교차 검증 */
public final class ProductBulkUpdateFieldValidationSupport {

	private ProductBulkUpdateFieldValidationSupport() {
	}

	public static boolean hasNoDuplicateFieldKeys(List<ProductBulkUpdateFieldItem> fields) {
		if (fields == null || fields.isEmpty()) {
			return true;
		}
		long distinctCount = fields.stream()
				.map(ProductBulkUpdateFieldItem::getFieldKey)
				.distinct()
				.count();
		return distinctCount == fields.size();
	}

	public static boolean hasTargetsWithFields(List<ProductBulkUpdateTargetItem> targets) {
		if (targets == null || targets.isEmpty()) {
			return true;
		}
		return targets.stream()
				.allMatch(target -> target.getFields() != null && !target.getFields().isEmpty());
	}

	public static boolean hasNoDuplicateFieldKeysPerTarget(List<ProductBulkUpdateTargetItem> targets) {
		if (targets == null) {
			return true;
		}
		return targets.stream()
				.allMatch(target -> hasNoDuplicateFieldKeys(target.getFields()));
	}

	public static boolean isPromotionPeriodConsistentPerTarget(List<ProductBulkUpdateTargetItem> targets) {
		if (targets == null) {
			return true;
		}
		return targets.stream()
				.allMatch(target -> isPromotionPeriodConsistent(target.getFields()));
	}

	public static boolean isManufacturerPromotionPeriodConsistentPerTarget(
			List<ProductBulkUpdateTargetItem> targets
	) {
		if (targets == null) {
			return true;
		}
		return targets.stream()
				.allMatch(target -> isManufacturerPromotionPeriodConsistent(target.getFields()));
	}

	public static boolean isPromotionPeriodConsistent(List<ProductBulkUpdateFieldItem> fields) {
		return isDateRangeConsistent(
				fields,
				Field.PROMOTION_START_DATE,
				Field.PROMOTION_END_DATE
		);
	}

	public static boolean isManufacturerPromotionPeriodConsistent(List<ProductBulkUpdateFieldItem> fields) {
		return isDateRangeConsistent(
				fields,
				Field.MANUFACTURER_PROMOTION_START_DATE,
				Field.MANUFACTURER_PROMOTION_END_DATE
		);
	}

	/** 시작·종료가 모두 있으면 시작 ≤ 종료 (프로모션 여부와 무관) */
	private static boolean isDateRangeConsistent(
			List<ProductBulkUpdateFieldItem> fields,
			Field startDateField,
			Field endDateField
	) {
		LocalDate startDate = getDateField(fields, startDateField);
		LocalDate endDate = getDateField(fields, endDateField);
		if (startDate == null || endDate == null) {
			return true;
		}
		return !startDate.isAfter(endDate);
	}

	private static LocalDate getDateField(List<ProductBulkUpdateFieldItem> fields, Field field) {
		return findFieldValue(fields, field.getFieldKey())
				.flatMap(value -> parseTypedFieldValue(field.getValueType(), value))
				.map(LocalDate.class::cast)
				.orElse(null);
	}

	private static java.util.Optional<Object> parseTypedFieldValue(ValueType valueType, String fieldValue) {
		if (!valueType.isValid(fieldValue)) {
			return java.util.Optional.empty();
		}
		return java.util.Optional.of(valueType.parse(fieldValue));
	}

	private static java.util.Optional<String> findFieldValue(
			List<ProductBulkUpdateFieldItem> fields,
			String fieldKey
	) {
		if (fields == null) {
			return java.util.Optional.empty();
		}
		Map<String, String> fieldMap = fields.stream()
				.filter(item -> item.getFieldKey() != null)
				.collect(Collectors.toMap(
						ProductBulkUpdateFieldItem::getFieldKey,
						ProductBulkUpdateFieldItem::getFieldValue,
						(first, second) -> second
				));
		return java.util.Optional.ofNullable(fieldMap.get(fieldKey));
	}
}
