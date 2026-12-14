package com.straumann.user.auth.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class MailService {
    private final JavaMailSender mailSender;

    public void sendAuthCode(String email, String code) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("[Straumann] 이메일 인증번호");
        message.setText("인증번호: " + code + "\n5분 내 입력해주세요");

        mailSender.send(message);
    }

    @Async
    public void sendInitialPassword(String email, String password) {
        SimpleMailMessage message = new SimpleMailMessage();
        log.info("메일 전송 : {}", email);
        message.setTo(email);
        message.setSubject("[Straumann] 임시 비밀번호 알림");
        message.setText("임시 비밀번호 : " + password);

        mailSender.send(message);
    }

    @Async
    public void sendExpireNote(String email) {
        SimpleMailMessage message = new SimpleMailMessage();
        log.info("메일 전송 : {}", email);
        message.setTo(email);
        message.setSubject("[Straumann] 비밀번호를 변경한지 90일이 지났습니다.");
        message.setText("비밀번호를 변경한지 90일이 지났습니다. 비밀번호를 변경해주세요.");

        mailSender.send(message);
    }
}
