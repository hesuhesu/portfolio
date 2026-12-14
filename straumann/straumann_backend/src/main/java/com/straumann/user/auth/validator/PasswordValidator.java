package com.straumann.user.auth.validator;

import com.straumann.user.auth.annotation.ValidPassword;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class PasswordValidator implements ConstraintValidator<ValidPassword, String> {

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.length() < 10) {
            return false;
        }

        return value.chars()
                .anyMatch(ch -> "!@#$%^&*()_+-={}[]:;\"'<>,.?/\\|`~".indexOf(ch) >= 0);
    }
}
