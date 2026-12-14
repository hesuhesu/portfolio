package com.ctl.common.mail.adapter;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.mail.config.MailProperties;
import com.ctl.common.mail.model.EmailInlineResource;
import com.ctl.common.mail.model.EmailMessage;
import com.ctl.common.mail.port.EmailSender;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Component;

import static com.ctl.common.exception.enums.ExceptionEnum.EMAIL_SEND_FAILED;
import static com.ctl.common.exception.enums.ExceptionEnum.MAIL_FROM_NOT_CONFIGURED;

/** JavaMailSender 기반 SMTP 메일 발송 */
@Component
@RequiredArgsConstructor
@Slf4j
public class JavaMailEmailSender implements EmailSender {

    private final JavaMailSender mailSender;
    private final MailProperties mailProperties;

    @Override
    public void send(EmailMessage message) {
        String from = mailProperties.getFrom();
        if (from == null || from.isBlank()) {
            throw new CommonExceptions(MAIL_FROM_NOT_CONFIGURED);
        }

        try {
            MimeMessage mimeMessage = mailSender.createMimeMessage();
            // multipart: HTML + plain text 동시 지원
            MimeMessageHelper helper = new MimeMessageHelper(mimeMessage, true, "UTF-8");
            helper.setFrom(buildFromAddress(from.trim(), mailProperties.getFromName()));
            helper.setTo(message.to().value());
            helper.setSubject(message.subject());

            if (hasTextBody(message)) {
                helper.setText(message.textBody(), message.htmlBody());
            } else {
                helper.setText(message.htmlBody(), true);
            }

            // Gmail·Outlook 등에서 data URI 대신 cid 인라인 이미지 사용
            for (EmailInlineResource inlineResource : message.inlineResources()) {
                helper.addInline(inlineResource.contentId(), inlineResource.resource());
            }

            mailSender.send(mimeMessage);
            log.info("메일 발송 완료. to={}", message.to().value());
        } catch (MessagingException e) {
            log.error("메일 발송 실패. to={}", message.to().value(), e);
            throw new CommonExceptions(EMAIL_SEND_FAILED);
        }
    }

    private static boolean hasTextBody(EmailMessage message) {
        return message.textBody() != null && !message.textBody().isBlank();
    }

    private static InternetAddress buildFromAddress(String from, String fromName) {
        try {
            if (fromName == null || fromName.isBlank()) {
                return new InternetAddress(from);
            }
            return new InternetAddress(from, fromName.trim(), "UTF-8");
        } catch (Exception e) {
            throw new CommonExceptions(EMAIL_SEND_FAILED, " [발신 주소]");
        }
    }
}
