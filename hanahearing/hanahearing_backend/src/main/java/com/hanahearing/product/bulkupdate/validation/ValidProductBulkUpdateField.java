package com.hanahearing.product.bulkupdate.validation;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.Documented;
import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/** 일괄적용 필드 화이트리스트·value_type·값 형식 검증 */
@Documented
@Constraint(validatedBy = ValidProductBulkUpdateFieldValidator.class)
@Target(ElementType.TYPE)
@Retention(RetentionPolicy.RUNTIME)
public @interface ValidProductBulkUpdateField {

	String message() default "일괄적용 필드 형식이 올바르지 않습니다.";

	Class<?>[] groups() default {};

	Class<? extends Payload>[] payload() default {};
}
