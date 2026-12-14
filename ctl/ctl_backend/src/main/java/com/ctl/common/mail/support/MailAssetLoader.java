package com.ctl.common.mail.support;

import java.util.Optional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;

/**
 * 메일 템플릿용 정적 리소스(로고 등) 로더.
 */
@Slf4j
@Component
public class MailAssetLoader {

    public static final String LOGO_CONTENT_ID = "ctlLogo";
    private static final String LOGO_CLASSPATH = "assets/logo.png";

    /** 메일 cid 인라인 첨부용 로고 리소스 */
    public Optional<Resource> loadLogoResource() {
        ClassPathResource resource = new ClassPathResource(LOGO_CLASSPATH);
        if (!resource.exists()) {
            log.warn("메일 로고 파일을 찾을 수 없습니다. path={}", LOGO_CLASSPATH);
            return Optional.empty();
        }
        return Optional.of(resource);
    }
}
