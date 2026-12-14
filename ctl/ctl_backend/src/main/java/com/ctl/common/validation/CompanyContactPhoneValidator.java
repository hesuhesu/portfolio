package com.ctl.common.validation;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class CompanyContactPhoneValidator implements ConstraintValidator<CompanyContactPhone, String> {

    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        if (value == null || value.isBlank()) {
            return false;
        }
        return CompanyValidationPatterns.CONTACT_PHONE.matcher(value.trim()).matches();
    }
}
