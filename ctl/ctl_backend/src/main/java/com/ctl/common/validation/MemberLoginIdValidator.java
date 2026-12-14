package com.ctl.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class MemberLoginIdValidator implements ConstraintValidator<MemberLoginId, String> {

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return true;
        }
        return MemberValidationPatterns.LOGIN_ID.matcher(value).matches();
    }
}
