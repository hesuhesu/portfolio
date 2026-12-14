package com.ctl.approval.support;

import com.ctl.common.mail.model.EmailAddress;
import com.ctl.common.mail.model.EmailInlineResource;
import com.ctl.common.mail.service.EmailService;
import com.ctl.common.mail.support.MailAssetLoader;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 승인 요청 긴급 건 알림 메일 발송.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class ApprovalEmergencyEmailNotifier {

    private static final String SUBJECT = "[관세법인 씨티엘] 긴급 승인 요청 알림";

    private final EmailService emailService;
    private final MailAssetLoader mailAssetLoader;

    /**
     * 결재자에게 긴급 승인 요청 메일을 발송한다.
     * 메일 발송 실패 시 로그만 남기고 승인 요청 처리는 유지한다.
     */
    public void sendEmergencyNotification(
            String approverName,
            String approverEmail,
            String uploaderName,
            String billOfLandingNumber,
            Long documentId
    ) {
        try {
            Map<String, Object> variables = new HashMap<>();
            variables.put("recipientName", approverName);
            variables.put("uploaderName", uploaderName);
            variables.put("billOfLandingNumber", billOfLandingNumber);

            List<EmailInlineResource> inlineResources = new ArrayList<>();
            mailAssetLoader.loadLogoResource().ifPresent(logo -> {
                variables.put("hasLogo", true);
                inlineResources.add(new EmailInlineResource(MailAssetLoader.LOGO_CONTENT_ID, logo));
            });
            if (!variables.containsKey("hasLogo")) {
                variables.put("hasLogo", false);
            }

            emailService.sendTemplate(
                    EmailAddress.of(approverEmail),
                    SUBJECT,
                    EmailService.TEMPLATE_APPROVAL_EMERGENCY,
                    variables,
                    inlineResources
            );
            log.info("긴급 승인 요청 메일 발송 완료 - documentId={}, approverEmail={}", documentId, approverEmail);
        } catch (Exception ex) {
            // 메일 실패는 사용자 승인 요청 성공에 영향을 주지 않음
            log.error("긴급 승인 요청 메일 발송 실패 - documentId={}, approverEmail={}", documentId, approverEmail, ex);
        }
    }
}
