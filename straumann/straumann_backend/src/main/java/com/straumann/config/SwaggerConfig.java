package com.straumann.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
@Profile({"local", "dev"})
@OpenAPIDefinition(
        info = @io.swagger.v3.oas.annotations.info.Info(
                title = "Straumann API",
                version = "1.0.0",
                description = "straumann_vendor_ledger_inquiry_system"
        ), security = @SecurityRequirement(name = "Authorization")
)
@SecurityScheme(
        name = "Authorization",
        type = SecuritySchemeType.HTTP,
        scheme = "Bearer",
        bearerFormat = "JWT"
)
public class SwaggerConfig {
    @Bean
    public GroupedOpenApi AuthApi() {
        return GroupedOpenApi.builder()
                .group("Auth API")
                .packagesToScan("com.straumann.user")
                .build();
    }
    @Bean
    public GroupedOpenApi BalanceApi() {
        return GroupedOpenApi.builder()
                .group("Balance API")
                .packagesToScan("com.straumann.vendor.balance")
                .build();
    }
    @Bean
    public GroupedOpenApi VendorCommonApi() {
        return GroupedOpenApi.builder()
                .group("기타 거래처 관련 API")
                .packagesToScan("com.straumann.vendor.common")
                .build();
    }
    @Bean
    public GroupedOpenApi BoardApi() {
        return GroupedOpenApi.builder()
                .group("게시판 관련 API")
                .packagesToScan("com.straumann.board")
                .build();
    }
    @Bean
    public GroupedOpenApi TransactionApi() {
        return GroupedOpenApi.builder()
                .group("거래 관련 API")
                .packagesToScan("com.straumann.vendor.transaction")
                .build();
    }
    @Bean
    public GroupedOpenApi Banner() {
        return GroupedOpenApi.builder()
                .group("배너 관련 API")
                .packagesToScan("com.straumann.banner")
                .build();
    }
    @Bean
    public GroupedOpenApi contract() {
        return GroupedOpenApi.builder()
                .group("계약 API")
                .packagesToScan("com.straumann.contract")
                .build();
    }
    @Bean
    public GroupedOpenApi tax() {
        return GroupedOpenApi.builder()
                .group("세금 API")
                .packagesToScan("com.straumann.tax")
                .build();
    }
    @Bean
    public GroupedOpenApi dashBoard() {
        return GroupedOpenApi.builder()
                .group("대시보드 API")
                .packagesToScan("com.straumann.dashboard")
                .build();
    }
}
