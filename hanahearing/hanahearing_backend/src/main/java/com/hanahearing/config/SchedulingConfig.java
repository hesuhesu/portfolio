package com.hanahearing.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.scheduling.annotation.EnableScheduling;

/** staging 미포함일 때만 @Scheduled 작업 활성화 */
@Configuration
@Profile("!staging")
@EnableScheduling
public class SchedulingConfig {
}
