package com.ctl.auth.support;

import com.ctl.common.mail.model.EmailAddress;
import com.ctl.common.mail.service.EmailService;
import com.ctl.common.model.Member;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Map;

/** 비밀번호 재설정 인증번호 메일 발송 */
@Component
@RequiredArgsConstructor
public class PasswordResetEmailNotifier {

    private static final String SUBJECT = "[CTL] 비밀번호 재설정 인증번호";

    private final EmailService emailService;

    public void sendVerificationCode(Member member, String plainCode, String email, int expiresMinutes) {
        String recipientName = member.getName() != null && !member.getName().isBlank()
                ? member.getName()
                : member.getLoginId();

        emailService.sendTemplate(
                EmailAddress.of(email),
                SUBJECT,
                EmailService.TEMPLATE_PASSWORD_RESET_CODE,
                Map.of(
                        "recipientName", recipientName,
                        "verificationCode", plainCode,
                        "expiresMinutes", expiresMinutes
                )
        );
    }
}
