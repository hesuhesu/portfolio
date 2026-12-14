package com.hanahearing.stt.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

/** google.cloud.stt-phrase-boost 설정 빈 등록. */
@Configuration
@EnableConfigurationProperties(GoogleCloudSttPhraseBoostProperties.class)
public class GoogleCloudSttPropertiesConfiguration {
}
