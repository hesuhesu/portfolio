package com.ctl.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class MemberPasswordValidator implements ConstraintValidator<MemberPassword, String> {

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return true;
        }

        int length = value.length();
        if (length < 8 || length > 16) {
            return false;
        }

        boolean hasLower = false;
        boolean hasUpper = false;
        boolean hasDigit = false;
        boolean hasSpecial = false;

        for (char ch : value.toCharArray()) {
            if (Character.isLowerCase(ch)) {
                hasLower = true;
            } else if (Character.isUpperCase(ch)) {
                hasUpper = true;
            } else if (Character.isDigit(ch)) {
                hasDigit = true;
            } else {
                hasSpecial = true;
            }
        }

        int categoryCount = 0;
        if (hasLower) {
            categoryCount++;
        }
        if (hasUpper) {
            categoryCount++;
        }
        if (hasDigit) {
            categoryCount++;
        }
        if (hasSpecial) {
            categoryCount++;
        }

        return categoryCount >= 2;
    }
}
