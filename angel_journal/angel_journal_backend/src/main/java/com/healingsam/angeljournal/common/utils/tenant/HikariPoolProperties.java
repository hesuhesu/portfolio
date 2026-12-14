package com.healingsam.angeljournal.common.utils.tenant;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * 멀티테넌트 Hikari 풀 공통 설정 ({@code spring.datasource.hikari.*}).
 */
@Data
@ConfigurationProperties(prefix = "spring.datasource.hikari")
public class HikariPoolProperties {

    private Integer maximumPoolSize;
    private Integer minimumIdle;
    private Long connectionTimeout;
    private Long idleTimeout;
    private Long maxLifetime;
    private Long leakDetectionThreshold;
    private Long validationTimeout;
}
