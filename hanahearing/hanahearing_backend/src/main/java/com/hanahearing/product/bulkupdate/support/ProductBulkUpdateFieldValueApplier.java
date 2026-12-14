package com.hanahearing.product.bulkupdate.support;

import com.hanahearing.domain.Product;
import com.hanahearing.domain.ProductBulkUpdateField;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/** product 엔티티 ↔ 일괄적용 field_key 값 변환 */
public final class ProductBulkUpdateFieldValueApplier {

	private ProductBulkUpdateFieldValueApplier() {
	}

	public static String readAsString(Product product, String fieldKey) {
		return serializeValue(ProductBulkUpdateFieldDefinitions.readProductValue(product, fieldKey));
	}

	public static Map<String, Object> toUpdateColumnMap(List<ProductBulkUpdateField> fields) {
		Map<String, Object> columnMap = new HashMap<>();
		for (ProductBulkUpdateField field : fields) {
			columnMap.put(
					field.getFieldKey(),
					ProductBulkUpdateFieldDefinitions.parseFieldValue(field.getValueType(), field.getFieldValue())
			);
		}
		return columnMap;
	}

	public static String serializeValue(Object value) {
		if (value == null) {
			return null;
		}
		return value.toString();
	}
}
