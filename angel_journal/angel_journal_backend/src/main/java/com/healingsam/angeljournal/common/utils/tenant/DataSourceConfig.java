package com.healingsam.angeljournal.common.utils.tenant;

import java.util.HashMap;
import java.util.Map;

import javax.sql.DataSource;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

import com.zaxxer.hikari.HikariDataSource;

@Configuration
@EnableConfigurationProperties({MultiTenantProperties.class, HikariPoolProperties.class})
public class DataSourceConfig {

    @Bean
    @Primary
    public DataSource dataSource(MultiTenantProperties tenantProps, HikariPoolProperties poolProps) {
        Map<Object, Object> targetDataSources = new HashMap<>();

        tenantProps.getTenants().forEach((tenantId, prop) -> {
            HikariDataSource ds = new HikariDataSource();
            ds.setUsername(prop.getUsername());
            ds.setPassword(prop.getPassword());
            ds.setJdbcUrl(prop.getUrl());
            setDriverClassForJdbcUrl(ds, prop.getUrl());

            ds.setPoolName("angel-journal-" + tenantId);
            applyHikariPoolSettings(ds, poolProps);

            targetDataSources.put(tenantId, ds);
        });

        CustomRoutingDataSource routingDataSource = new CustomRoutingDataSource();
        routingDataSource.setTargetDataSources(targetDataSources);

        Object defaultDs = targetDataSources.get("ilg");
        if (defaultDs == null) {
            throw new IllegalStateException("천사일지 데이터소스 설정이 존재하지 않습니다.");
        }

        routingDataSource.setDefaultTargetDataSource(defaultDs);
        routingDataSource.afterPropertiesSet();

        return routingDataSource;
    }

    /**
     * {@code jdbc:log4jdbc:...} → DriverSpy (개발/로컬). 그 외 → 네이티브 드라이버 (운영 권장).
     */
    static void setDriverClassForJdbcUrl(HikariDataSource ds, String url) {
        if (url == null || url.isBlank()) {
            throw new IllegalArgumentException("테넌트 JDBC URL이 비어 있습니다.");
        }
        if (url.contains("log4jdbc")) {
            ds.setDriverClassName("net.sf.log4jdbc.sql.jdbcapi.DriverSpy");
            return;
        }
        if (url.startsWith("jdbc:mysql:")) {
            ds.setDriverClassName("com.mysql.cj.jdbc.Driver");
            return;
        }
        if (url.startsWith("jdbc:mariadb:")) {
            ds.setDriverClassName("org.mariadb.jdbc.Driver");
            return;
        }
        throw new IllegalArgumentException("지원하지 않는 JDBC URL 형식입니다: " + url);
    }

    private static void applyHikariPoolSettings(HikariDataSource ds, HikariPoolProperties p) {
        if (p == null) {
            return;
        }
        if (p.getMaximumPoolSize() != null) {
            ds.setMaximumPoolSize(p.getMaximumPoolSize());
        }
        if (p.getMinimumIdle() != null) {
            ds.setMinimumIdle(p.getMinimumIdle());
        }
        if (p.getConnectionTimeout() != null) {
            ds.setConnectionTimeout(p.getConnectionTimeout());
        }
        if (p.getIdleTimeout() != null) {
            ds.setIdleTimeout(p.getIdleTimeout());
        }
        if (p.getMaxLifetime() != null) {
            ds.setMaxLifetime(p.getMaxLifetime());
        }
        if (p.getLeakDetectionThreshold() != null) {
            ds.setLeakDetectionThreshold(p.getLeakDetectionThreshold());
        }
        if (p.getValidationTimeout() != null) {
            ds.setValidationTimeout(p.getValidationTimeout());
        }
    }
}
