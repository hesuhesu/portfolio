package com.ctl.common.validation;

import java.util.regex.Pattern;

public final class MemberValidationPatterns {

    private MemberValidationPatterns() {
    }

    static final Pattern LOGIN_ID = Pattern.compile(
            "^(?:[a-z]{5,20}|(?=.*[a-z])(?=.*\\d)[a-z0-9]{5,20})$"
    );

    static final Pattern MEMBER_NAME = Pattern.compile("^[가-힣a-zA-Z0-9]+$");

    static final Pattern MEMBER_EMAIL = Pattern.compile("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$");

    /** 02 9·10자리 / 그 외 10·11자리 하이픈 포맷 */
    static final Pattern MEMBER_PHONE = Pattern.compile(
            "^(?:02-\\d{3}-\\d{4}|02-\\d{4}-\\d{4}|\\d{3}-\\d{3}-\\d{4}|\\d{3}-\\d{4}-\\d{4})$"
    );
}
