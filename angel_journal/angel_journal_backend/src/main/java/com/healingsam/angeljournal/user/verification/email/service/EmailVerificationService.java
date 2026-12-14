package com.healingsam.angeljournal.user.verification.email.service;

import com.healingsam.angeljournal.common.utils.DateUtils;
import com.healingsam.angeljournal.user.bang1004.mapper.Bang1004Mapper;
import com.healingsam.angeljournal.common.utils.EmailUtils;
import com.healingsam.angeljournal.user.domain.EmailVerification;
import com.healingsam.angeljournal.user.verification.email.req.EmailVerificationCodeReq;
import com.healingsam.angeljournal.user.verification.email.req.EmailVerificationReq;
import com.healingsam.angeljournal.user.verification.email.mapper.EmailVerificationMapper;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;
import java.io.UnsupportedEncodingException;
import java.time.LocalDateTime;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ClassPathResource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailVerificationService {


    @Value("${spring.mail.display-name}")
    private String fromName;

    @Value("${spring.mail.display-email}")
    private String fromEmail;


    private final int CODE_EXPIRE = 10;

    private final EmailVerificationMapper emailVarificationMapper;
    private final Bang1004Mapper bang1004MemberMapper;
    private final JavaMailSender javaMailSender;

    /**
     * 이메일 인증 코드 요청
     *
     * @param request
     */
    public void saveEmailVerificationCode(EmailVerificationCodeReq request) throws Exception {
        log.info("이메일 인증 요청 코드 생성 시작 - email: {}", request.getEmail());

        String code = EmailUtils.generateCode();
        int result = 0;

        EmailVerification emailVerification = emailVarificationMapper.findByEmail(
            request.getEmail());

        if (emailVerification != null) {
            emailVerification.setExpireDt(LocalDateTime.now().plusMinutes(CODE_EXPIRE));
            emailVerification.setVerifiedYn('N');
            emailVerification.setVerifiedDt(null);
            emailVerification.setCode(code);

            result = emailVarificationMapper.updateEmailVerification(emailVerification);
        } else {
            emailVerification = EmailVerification.builder().email(request.getEmail()).code(code)
                .build();
            result = emailVarificationMapper.insertEmailVerification(emailVerification);
        }

        if (result < 1) {
            log.error("이메일 인증 요청 코드 생성 실패 - email : {}", request.getEmail());
            throw new CommonException(ExceptionCode.EMAIL_VERIFICATION_REQUEST_CODE_ERROR);
        }

        emailVerification = emailVarificationMapper.findByOid(emailVerification.getOid());

        sendEmailCode(request.getEmail(), code,
            emailVarificationMapper.findByOid(emailVerification.getOid()));
    }

    /**
     * 이메일 인증 요청
     *
     * @param request
     */
    public void verifyCode(EmailVerificationReq request) {
        log.info("이메일 인증 처리 시작 - email: {}, code: {}", request.getEmail(), request.getCode());

        EmailVerification emailVerification = emailVarificationMapper.findByEmail(
            request.getEmail());
        if (emailVerification == null) {
            log.error("인증번호 요청 이력이 없는 이메일 - email: {}", request.getEmail());
            throw new CommonException(ExceptionCode.EMAIL_VERIFICATION_EMAIL_NOT_REQUESTED);
        }

        if (LocalDateTime.now().isAfter(emailVerification.getExpireDt())) {
            log.error("이메일 인증번호 만료 - email: {}", request.getEmail());
            throw new CommonException(ExceptionCode.EMAIL_VERIFICATION_CODE_EXPIRE);
        }

        if (!emailVerification.getCode().equals(request.getCode())) {
            log.error("이메일 인증번호 불일치 - email: {}, code: {}", request.getEmail(), request.getCode());
            throw new CommonException(ExceptionCode.EMAIL_VERIFICATION_CODE_NOT_VALID);
        }

        emailVerification.setVerifiedYn('Y');
        emailVerification.setVerifiedDt(LocalDateTime.now());
        int result = emailVarificationMapper.updateEmailVerification(emailVerification);
        if (result < 1) {
            throw new CommonException(ExceptionCode.EMAIL_VERIFICATION_UPDATE_FAILED);
        }
    }

    private void sendEmailCode(String toEmail, String code, EmailVerification emailVerification) {

        MimeMessage message = javaMailSender.createMimeMessage();

        try {
            MimeMessageHelper messageHelper = new MimeMessageHelper(message, true);

            messageHelper.setTo(toEmail);
            messageHelper.setFrom(new InternetAddress(fromEmail, "천사일지", "UTF-8"));
            messageHelper.setSubject("[천사일지] 인증번호를 알려드립니다.");
            messageHelper.setText(generateEmailMessage(code, emailVerification), true);

            ClassPathResource img = new ClassPathResource(
                "assets/1004ilg-logo.png");
            messageHelper.addInline("logo", img);

            javaMailSender.send(message);
        } catch (MessagingException e) {
            log.error("이메일 인증번호 발송 에러 == {}", e.getMessage());
            throw new CommonException(ExceptionCode.EMAIL_VERIFICATION_SEND_EMAIL_FAILED);
        } catch (UnsupportedEncodingException e) {
            throw new RuntimeException(e);
        }
    }

    // 이메일 메시지(HTML) 생성
    private String generateEmailMessage(String code, EmailVerification emailVerification) {

        String date = DateUtils.toKoreanDateTime(emailVerification.getExpireDt());

        return "<!DOCTYPE html>\n"
            + "<html lang=\"ko\">\n"
            + "<head>\n"
            + "  <meta charset=\"UTF-8\" />\n"
            + "  <title>인증번호 안내</title>\n"
            + "</head>\n"
            + "<body\n"
            + "  style=\"\n"
            + "    margin: 0;\n"
            + "    padding: 0;\n"
            + "    background-color: #f5f6f7;\n"
            + "    font-family: 'Apple SD Gothic Neo', 'Noto Sans KR', Arial, sans-serif;\n"
            + "    color: #333;\n"
            + "  \"\n"
            + ">\n"
            + "  <div\n"
            + "    style=\"\n"
            + "      max-width: 640px;\n"
            + "      margin: 40px auto;\n"
            + "      background-color: #ffffff;\n"
            + "      border-radius: 8px;\n"
            + "      overflow: hidden;\n"
            + "      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);\n"
            + "    \"\n"
            + "  >\n"
            + "    \n"
            + "\n"
            + "    <!-- Content -->\n"
            + "    <div style=\"padding: 32px 24px;\">\n"
            + "\n"
            + "    <!-- Header: 이미지 하나로 -->\n"
            + "    <div style=\"padding: 0; margin: 0;\">\n"
            + "      <img\n"
            + "        src='cid:logo' alt=\"천사일지\"\n"
            + "        style=\"padding: 32px 24px; width:100%; max-width:120px; height:auto; border:0; margin:0; padding:0;\"\n"
            + "      />\n"
            + "    </div>\n"
            + "    <br/>\n"
            + "      <h2 style=\"margin: 0 0 16px; font-size: 22px; font-weight: 700;\">\n"
            + "        인증번호가 도착했습니다.\n"
            + "      </h2>\n"
            + "\n"
            + "      <p style=\"margin: 0 0 24px; font-size: 15px; line-height: 1.6; color: #555;\">\n"
            + "        아래의 인증번호를 천사일지 인증번호 입력창에 입력해주세요.<br />\n"
            + "        <strong>인증번호는 받기 요청 후 10분간만</strong> 사용할 수 있습니다.\n"
            + "      </p>\n"
            + "\n"
            + "      <div\n"
            + "        style=\"\n"
            + "          background-color: #f7f9fc;\n"
            + "          border-radius: 8px;\n"
            + "          padding: 20px;\n"
            + "          margin-bottom: 20px;\n"
            + "        \"\n"
            + "      >\n"
            + "      <p style=\"margin: 0; font-size: 16px; color: black;\">\n"
            + "        <strong>인증번호</strong>\n"
            + "        <span style=\"color: #18AFBA; font-weight: 600;\">\n"
            + "          &nbsp;&nbsp;" + code + "\n"
            + "        </span>\n"
            + "      </p>\n"
            + "      <p style=\"margin: 0; font-size: 16px; color: black;\">\n"
            + "        <strong>유효시간</strong>\n"
            + "        <span style=\"color: #18AFBA; font-weight: 600;\">\n"
            + "          &nbsp;&nbsp;" + date + "   \n"
            + "        </span>\n"
            + "      </p>\n"
            + "    </div>\n"
            + "\n"
            + "    <!-- Footer -->\n"
            + "    <div\n"
            + "      style=\"\n"
            + "        padding: 20px 24px;\n"
            + "        border-top: 1px solid #eee;\n"
            + "        font-size: 12px;\n"
            + "        color: #888;\n"
            + "        line-height: 1.5;\n"
            + "      \"\n"
            + "    >\n"
            + "      본 메일은 발송전용입니다. 궁금하신 사항은<br />\n"
            + "      고객센터 T.070-7725-1007로 문의주시면 신속하게 처리해드리겠습니다.<br />\n"
            + "      Copyright ⓒ (주)힐링샘. All rights reserved.\n"
            + "    </div>\n"
            + "  </div>\n"
            + "</body>\n"
            + "</html>\n";
    }
}
