package com.ctl.common.mail.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

/** ctl.mail.* — 발신 주소 등 애플리케이션 메일 설정 */
@Getter
@Setter
@ConfigurationProperties(prefix = "ctl.mail")
public class MailProperties {

    /** 발신 이메일 주소 (spring.mail.username 과 별도로 표시명·From 헤더에 사용) */
    private String from = "";

    /** 발신자 표시 이름 (예: CTL) */
    private String fromName = "CTL";
}
