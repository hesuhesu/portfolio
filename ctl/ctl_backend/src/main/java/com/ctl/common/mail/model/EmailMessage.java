package com.ctl.common.mail.model;

import com.ctl.common.exception.CommonExceptions;

import java.util.List;

import static com.ctl.common.exception.enums.ExceptionEnum.MAIL_HTML_BODY_REQUIRED;
import static com.ctl.common.exception.enums.ExceptionEnum.MAIL_RECIPIENT_REQUIRED;
import static com.ctl.common.exception.enums.ExceptionEnum.MAIL_SUBJECT_REQUIRED;

/** 발송할 메일 한 건 (HTML 본문 + 선택적 plain text + 인라인 이미지) */
public record EmailMessage(
        EmailAddress to,
        String subject,
        String htmlBody,
        String textBody,
        List<EmailInlineResource> inlineResources
) {

    public EmailMessage(EmailAddress to, String subject, String htmlBody, String textBody) {
        this(to, subject, htmlBody, textBody, List.of());
    }

    public EmailMessage {
        if (to == null) {
            throw new CommonExceptions(MAIL_RECIPIENT_REQUIRED);
        }
        if (subject == null || subject.isBlank()) {
            throw new CommonExceptions(MAIL_SUBJECT_REQUIRED);
        }
        if (htmlBody == null || htmlBody.isBlank()) {
            throw new CommonExceptions(MAIL_HTML_BODY_REQUIRED);
        }
        subject = subject.trim();
        inlineResources = inlineResources == null ? List.of() : List.copyOf(inlineResources);
    }

    /** plain text 없이 HTML만 보낼 때 */
    public static EmailMessage htmlOnly(EmailAddress to, String subject, String htmlBody) {
        return new EmailMessage(to, subject, htmlBody, null);
    }
}
