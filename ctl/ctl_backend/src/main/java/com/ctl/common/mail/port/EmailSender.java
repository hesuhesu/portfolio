package com.ctl.common.mail.port;

import com.ctl.common.mail.model.EmailMessage;

/** 메일 전송 포트 — SMTP 구현체와 분리 */
public interface EmailSender {

    void send(EmailMessage message);
}
