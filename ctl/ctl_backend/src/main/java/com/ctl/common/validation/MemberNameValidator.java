package com.ctl.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import java.nio.charset.StandardCharsets;

public class MemberNameValidator implements ConstraintValidator<MemberName, String> {

    private static final int MAX_BYTE_LENGTH = 150;

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return true;
        }

        if (value.getBytes(StandardCharsets.UTF_8).length > MAX_BYTE_LENGTH) {
            return false;
        }

        return MemberValidationPatterns.MEMBER_NAME.matcher(value).matches();
    }
}
