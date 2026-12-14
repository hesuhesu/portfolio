package com.hanahearing.product.bulkupdate.validation;

import com.hanahearing.product.bulkupdate.dto.model.ProductBulkUpdateFieldItem;
import com.hanahearing.product.bulkupdate.support.ProductBulkUpdateFieldDefinitions;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

/** field_key 화이트리스트·value_type 일치·값 파싱 검증 */
public class ValidProductBulkUpdateFieldValidator
		implements ConstraintValidator<ValidProductBulkUpdateField, ProductBulkUpdateFieldItem> {

	@Override
	public boolean isValid(ProductBulkUpdateFieldItem item, ConstraintValidatorContext context) {
		if (item == null) {
			return true;
		}

		String fieldKey = item.getFieldKey();
		if (!ProductBulkUpdateFieldDefinitions.isAllowedFieldKey(fieldKey)) {
			setMessage(context, "허용되지 않은 일괄적용 필드입니다: " + fieldKey);
			return false;
		}

		String expectedValueType = ProductBulkUpdateFieldDefinitions.expectedValueType(fieldKey).orElse(null);
		if (expectedValueType == null || !expectedValueType.equals(item.getValueType())) {
			setMessage(context, "필드 value_type이 올바르지 않습니다: " + fieldKey);
			return false;
		}

		if (!ProductBulkUpdateFieldDefinitions.isValidFieldValue(expectedValueType, item.getFieldValue())) {
			setMessage(context, "필드 값 형식이 올바르지 않습니다: " + fieldKey);
			return false;
		}

		return true;
	}

	private void setMessage(ConstraintValidatorContext context, String message) {
		context.disableDefaultConstraintViolation();
		context.buildConstraintViolationWithTemplate(message).addConstraintViolation();
	}
}
