package com.hanahearing.report;

import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.util.StreamUtils;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Slf4j
@Component
public class PromptTemplateService {
    public String loadReportPrompt() {
        try {
            ClassPathResource resource = new ClassPathResource("prompt/report.txt");
            return StreamUtils.copyToString(resource.getInputStream(), StandardCharsets.UTF_8);
        } catch (IOException e) {
            log.error("report.txt 로드 실패", e);
            throw new IllegalStateException("프롬프트 파일을 읽을 수 없습니다.", e);
        }
    }
}
