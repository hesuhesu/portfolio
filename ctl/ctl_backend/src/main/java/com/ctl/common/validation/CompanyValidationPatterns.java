package com.ctl.common.validation;

import java.util.regex.Pattern;

public final class CompanyValidationPatterns {

    private CompanyValidationPatterns() {
    }

    /** 사업자번호: 숫자 10자리, 하이픈 없음 */
    static final Pattern BUSINESS_NUMBER = Pattern.compile("^\\d{10}$");

    /** 연락처: 숫자 9~11자리(02 지역번호 포함), 하이픈 없음 */
    static final Pattern CONTACT_PHONE = Pattern.compile("^\\d{9,11}$");

    /** 업체코드: 영문·숫자 2~50자 */
    static final Pattern COMPANY_CODE = Pattern.compile("^[a-zA-Z0-9]{2,50}$");
}
