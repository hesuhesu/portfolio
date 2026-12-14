package com.healingsam.angeljournal.common.config;

import org.jodconverter.core.DocumentConverter;
import org.jodconverter.local.LocalConverter;
import org.jodconverter.local.office.LocalOfficeManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OfficeConfig {

    @Bean(initMethod = "start", destroyMethod = "stop")
    public LocalOfficeManager officeManager() {
        return LocalOfficeManager.builder()
            .portNumbers(2002)
            .build();
    }

    @Bean
    public DocumentConverter documentConverter(LocalOfficeManager officeManager) {
        return LocalConverter.make(officeManager);
    }
}