package com.ctl.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class CompanyBusinessNumberValidator implements ConstraintValidator<CompanyBusinessNumber, String> {

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return false;
        }
        return CompanyValidationPatterns.BUSINESS_NUMBER.matcher(value.trim()).matches();
    }
}
