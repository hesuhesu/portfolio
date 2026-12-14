package com.ctl;

import com.ctl.daily.properties.DailyReportProperties;
import com.ctl.progress.rule.config.RuleValidationAiProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@EnableConfigurationProperties({DailyReportProperties.class, RuleValidationAiProperties.class})
@SpringBootApplication
public class CtlApplication {
    public static void main(String[] args) {
        SpringApplication.run(CtlApplication.class, args);
    }
}