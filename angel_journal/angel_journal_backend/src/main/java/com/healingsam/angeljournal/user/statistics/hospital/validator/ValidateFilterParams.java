package com.healingsam.angeljournal.user.statistics.hospital.validator;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;
import java.lang.annotation.*;

/**
 * aggregationBasis에 따른 필터 파라미터 검증
 *
 * - GRADE: genderIncluded만 사용, gender/includeWorker는 무시
 * - CLASS: gender만 사용, genderIncluded/includeWorker는 무시
 * - MONTH: gender + includeWorker 모두 사용, genderIncluded는 무시
 */
@Target({ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = HospitalTransferFilterValidator.class)
@Documented
public @interface ValidateFilterParams {
    String message() default "Invalid filter parameters for aggregation basis";
    Class<?>[] groups() default {};
    Class<? extends Payload>[] payload() default {};
}
