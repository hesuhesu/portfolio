package com.ctl.common.mail.model;

import com.ctl.common.exception.CommonExceptions;

import static com.ctl.common.exception.enums.ExceptionEnum.MAIL_ADDRESS_REQUIRED;

/** 수신·발신 이메일 주소 (공백 trim, 빈 값 방지) */
public record EmailAddress(String value) {

    public EmailAddress {
        if (value == null || value.isBlank()) {
            throw new CommonExceptions(MAIL_ADDRESS_REQUIRED);
        }
        value = value.trim();
    }

    public static EmailAddress of(String raw) {
        return new EmailAddress(raw);
    }
}
