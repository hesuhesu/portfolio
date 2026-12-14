package com.ctl.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class MemberPhoneValidator implements ConstraintValidator<MemberPhone, String> {

    private static final int MAX_LENGTH = 13;

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return true;
        }

        if (value.length() > MAX_LENGTH) {
            return false;
        }

        return MemberValidationPatterns.MEMBER_PHONE.matcher(value).matches();
    }
}
