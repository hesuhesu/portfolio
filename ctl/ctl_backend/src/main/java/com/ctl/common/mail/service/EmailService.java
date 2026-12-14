package com.ctl.common.mail.service;

import com.ctl.common.mail.model.EmailAddress;
import com.ctl.common.mail.model.EmailInlineResource;
import com.ctl.common.mail.model.EmailMessage;
import com.ctl.common.mail.port.EmailSender;
import com.ctl.common.mail.port.EmailTemplateRenderer;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

/** 템플릿 렌더링 + 발송을 한 번에 처리하는 공통 메일 서비스 */
@Service
@RequiredArgsConstructor
public class EmailService {

    public static final String TEMPLATE_PASSWORD_RESET_CODE = "mail/password-reset-code";
    public static final String TEMPLATE_APPROVAL_EMERGENCY = "mail/approval-emergency";

    private final EmailSender emailSender;
    private final EmailTemplateRenderer templateRenderer;

    /** 템플릿(baseName) + 변수로 HTML/text 본문을 만들어 발송 */
    public void sendTemplate(
            EmailAddress to,
            String subject,
            String templateBaseName,
            Map<String, Object> variables
    ) {
        sendTemplate(to, subject, templateBaseName, variables, List.of());
    }

    /** 인라인 이미지(cid) 포함 템플릿 메일 발송 */
    public void sendTemplate(
            EmailAddress to,
            String subject,
            String templateBaseName,
            Map<String, Object> variables,
            List<EmailInlineResource> inlineResources
    ) {
        String htmlBody = templateRenderer.renderHtml(templateBaseName, variables);
        String textBody = templateRenderer.renderText(templateBaseName, variables);
        EmailMessage message = new EmailMessage(to, subject, htmlBody, textBody, inlineResources);
        emailSender.send(message);
    }
}
