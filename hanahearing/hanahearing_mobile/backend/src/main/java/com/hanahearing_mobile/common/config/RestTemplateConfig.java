package com.hanahearing_mobile.common.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.client.RestTemplateBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class RestTemplateConfig {

    @Bean
    RestTemplate restTemplate() {
        return new RestTemplate();
    }

    /** Claude Haiku STT 보정 — 긴 읽기 타임아웃 */
    @Bean(name = "claudeRestTemplate")
    RestTemplate claudeRestTemplate(
            RestTemplateBuilder builder,
            @Value("${ema.stt.refine.claude-read-timeout-ms:120000}") long readTimeoutMs) {
        return builder
                .setConnectTimeout(java.time.Duration.ofSeconds(10))
                .setReadTimeout(java.time.Duration.ofMillis(readTimeoutMs))
                .build();
    }
}
