package com.hanahearing.product.bulkupdate.support;

import com.hanahearing.domain.Product;
import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Arrays;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

/** 일괄적용 허용 필드 정의 (field_key · value_type · Product getter) */
public final class ProductBulkUpdateFieldDefinitions {

	public enum ValueType {
		BIGINT {
			@Override
			public boolean isValid(String fieldValue) {
				try {
					Long.parseLong(fieldValue);
					return true;
				} catch (NumberFormatException e) {
					return false;
				}
			}

			@Override
			public Object parse(String fieldValue) {
				return Long.parseLong(fieldValue);
			}
		},
		BOOLEAN {
			@Override
			public boolean isValid(String fieldValue) {
				return "true".equalsIgnoreCase(fieldValue) || "false".equalsIgnoreCase(fieldValue);
			}

			@Override
			public Object parse(String fieldValue) {
				return Boolean.parseBoolean(fieldValue);
			}
		},
		DATE {
			@Override
			public boolean isValid(String fieldValue) {
				try {
					LocalDate.parse(fieldValue);
					return true;
				} catch (DateTimeParseException e) {
					return false;
				}
			}

			@Override
			public Object parse(String fieldValue) {
				return LocalDate.parse(fieldValue);
			}
		},
		STRING {
			@Override
			public boolean isValid(String fieldValue) {
				return fieldValue != null && !fieldValue.isBlank();
			}

			@Override
			public Object parse(String fieldValue) {
				return fieldValue.trim();
			}
		};

		public abstract boolean isValid(String fieldValue);

		public abstract Object parse(String fieldValue);
	}

	public enum Field {
		PRODUCT_NAME("product_name", ValueType.STRING, Product::getProductName),
		HQ_PRICE("hq_price", ValueType.BIGINT, Product::getHqPrice),
		PH_PRICE("ph_price", ValueType.BIGINT, Product::getPhPrice),
		FRANCHISE_PRICE("franchise_price", ValueType.BIGINT, Product::getFranchisePrice),
		NEW_FRANCHISE_PRICE("new_franchise_price", ValueType.BIGINT, Product::getNewFranchisePrice),
		SPECIAL_PRICE1("special_price1", ValueType.BIGINT, Product::getSpecialPrice1),
		SPECIAL_PRICE2("special_price2", ValueType.BIGINT, Product::getSpecialPrice2),
		PROMOTION_PRICE("promotion_price", ValueType.BIGINT, Product::getPromotionPrice),
		IS_PROMOTION("is_promotion", ValueType.BOOLEAN, Product::getPromotion),
		PROMOTION_START_DATE("promotion_start_date", ValueType.DATE, Product::getPromotionStartDate),
		PROMOTION_END_DATE("promotion_end_date", ValueType.DATE, Product::getPromotionEndDate),
		IS_MANUFACTURER_PROMOTION("is_manufacturer_promotion", ValueType.BOOLEAN, Product::getManufacturerPromotion),
		MANUFACTURER_PROMOTION_PRICE(
				"manufacturer_promotion_price",
				ValueType.BIGINT,
				Product::getManufacturerPromotionPrice
		),
		MANUFACTURER_PROMOTION_START_DATE(
				"manufacturer_promotion_start_date",
				ValueType.DATE,
				Product::getManufacturerPromotionStartDate
		),
		MANUFACTURER_PROMOTION_END_DATE(
				"manufacturer_promotion_end_date",
				ValueType.DATE,
				Product::getManufacturerPromotionEndDate
		);

		private static final Map<String, Field> BY_KEY = Arrays.stream(values())
				.collect(Collectors.toUnmodifiableMap(Field::getFieldKey, field -> field));

		private final String fieldKey;
		private final ValueType valueType;
		private final Function<Product, Object> productValueReader;

		Field(String fieldKey, ValueType valueType, Function<Product, Object> productValueReader) {
			this.fieldKey = fieldKey;
			this.valueType = valueType;
			this.productValueReader = productValueReader;
		}

		public String getFieldKey() {
			return fieldKey;
		}

		public ValueType getValueType() {
			return valueType;
		}

		public String getValueTypeName() {
			return valueType.name();
		}

		public Object readFrom(Product product) {
			if (product == null) {
				return null;
			}
			return productValueReader.apply(product);
		}

		public static Optional<Field> findByKey(String fieldKey) {
			return Optional.ofNullable(BY_KEY.get(fieldKey));
		}
	}

	private ProductBulkUpdateFieldDefinitions() {
	}

	public static Set<String> allowedFieldKeys() {
		return Field.BY_KEY.keySet();
	}

	public static boolean isAllowedFieldKey(String fieldKey) {
		return fieldKey != null && Field.BY_KEY.containsKey(fieldKey);
	}

	public static Optional<String> expectedValueType(String fieldKey) {
		return Field.findByKey(fieldKey).map(Field::getValueTypeName);
	}

	public static boolean isValidFieldValue(String valueType, String fieldValue) {
		if (fieldValue == null || fieldValue.isBlank()) {
			return false;
		}
		try {
			return ValueType.valueOf(valueType).isValid(fieldValue);
		} catch (IllegalArgumentException e) {
			return false;
		}
	}

	public static Object parseFieldValue(String valueType, String fieldValue) {
		return ValueType.valueOf(valueType).parse(fieldValue);
	}

	public static Object readProductValue(Product product, String fieldKey) {
		return Field.findByKey(fieldKey)
				.map(field -> field.readFrom(product))
				.orElse(null);
	}
}
