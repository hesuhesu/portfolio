package com.healingsam.angeljournal.user.statistics.hospital.validator;

import com.healingsam.angeljournal.user.statistics.common.enums.AggregationBasis;
import com.healingsam.angeljournal.user.statistics.hospital.dto.req.HospitalTransferStatisticsSearchReq;
import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;
import lombok.extern.slf4j.Slf4j;

/**
 * aggregationBasis에 따른 필터 파라미터 검증
 *
 * GRADE 기준:
 *   - genderIncluded: 필수 (NOT NULL)
 *   - gender: 무시
 *   - includeWorker: N/A
 *
 * CLASS 기준:
 *   - gender: 필수 (NOT NULL)
 *   - genderIncluded: 무시
 *   - includeWorker: N/A
 *
 * MONTH 기준:
 *   - gender: 필수 (NOT NULL)
 *   - includeWorker: 필수 (NOT NULL)
 *   - genderIncluded: 무시
 */
@Slf4j
public class HospitalTransferFilterValidator implements
    ConstraintValidator<ValidateFilterParams, HospitalTransferStatisticsSearchReq> {

    @Override
    public boolean isValid(HospitalTransferStatisticsSearchReq value,
                          ConstraintValidatorContext context) {

        if (value == null || value.getAggregationBasis() == null) {
            return true;  // Other validators handle null
        }

        return switch (value.getAggregationBasis()) {
            case GRADE -> validateGradeBasis(value, context);
            case CLASS -> validateClassBasis(value, context);
            case MONTH -> validateMonthBasis(value, context);
        };
    }

    /**
     * GRADE 기준 검증: genderIncluded 필수
     */
    private boolean validateGradeBasis(HospitalTransferStatisticsSearchReq req,
                                       ConstraintValidatorContext context) {
        if (req.getGenderIncluded() == null) {
            addViolation(context, "GRADE 기준에서는 genderIncluded가 필수입니다");
            return false;
        }
        return true;
    }

    /**
     * CLASS 기준 검증: gender 필수
     */
    private boolean validateClassBasis(HospitalTransferStatisticsSearchReq req,
                                       ConstraintValidatorContext context) {
        if (req.getGender() == null) {
            addViolation(context, "CLASS 기준에서는 gender가 필수입니다");
            return false;
        }
        return true;
    }

    /**
     * MONTH 기준 검증: gender + includeWorker 모두 필수
     */
    private boolean validateMonthBasis(HospitalTransferStatisticsSearchReq req,
                                       ConstraintValidatorContext context) {
        boolean valid = true;

        if (req.getGender() == null) {
            addViolation(context, "MONTH 기준에서는 gender가 필수입니다");
            valid = false;
        }

        if (req.getIncludeWorker() == null) {
            addViolation(context, "MONTH 기준에서는 includeWorker가 필수입니다");
            valid = false;
        }

        return valid;
    }

    /**
     * Constraint violation 추가
     */
    private void addViolation(ConstraintValidatorContext context, String message) {
        context.disableDefaultConstraintViolation();
        context.buildConstraintViolationWithTemplate(message)
               .addConstraintViolation();
    }
}
