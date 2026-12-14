package com.hanahearing.common;

import com.hanahearing.exception.EmailException;
import java.text.MessageFormat;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.MailSender;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class MailSendManager {

	private final MailSender mailSender;

	@Value("${spring.mail.display-name}")
	private String fromName;

	@Value("${spring.mail.username}")
	private String email;

	public void sendErrorLog(String toEmail, String error) {
		SimpleMailMessage message = new SimpleMailMessage();
		message.setTo(toEmail);
		message.setFrom(email);
		message.setSubject("에러로그입니다.");
		message.setText(error);
		try {
			mailSender.send(message);
		} catch (MailException e) {
			throw new EmailException();
		}
	}

	// 이메일로 text 전송
	public void makeAuthCodeMail(String toEmail, String authCode) {
		SimpleMailMessage message = new SimpleMailMessage();
		message.setTo(toEmail);
		message.setFrom(email);
		message.setSubject(MessageFormat.format("[{0}] 회원가입 인증번호입니다.", fromName));
		message.setText("이메일 인증 코드 : " + authCode);
		try {
			mailSender.send(message);
		} catch (MailException e) {
			e.printStackTrace();
			throw new EmailException();
		}
	}

	/** 제목·본문 지정 평문 메일 (알림용). */
	public void sendPlainMail(String toEmail, String subject, String text) {
		SimpleMailMessage message = new SimpleMailMessage();
		message.setTo(toEmail);
		message.setFrom(email);
		message.setSubject(subject);
		message.setText(text);
		try {
			mailSender.send(message);
		} catch (MailException e) {
			e.printStackTrace();
			throw new EmailException();
		}
	}
}
