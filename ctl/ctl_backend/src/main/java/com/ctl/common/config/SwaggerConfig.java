package com.ctl.common.config;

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
                title = "CTL API",
                version = "1.0.0",
                description = "ctl"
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
                .packagesToScan("com.ctl.auth")
                .build();
    }
    @Bean
    public GroupedOpenApi MemberManagementApi() {
        return GroupedOpenApi.builder()
                .group("사용자 관리 API")
                .packagesToScan("com.ctl.member")
                .build();
    }

    @Bean
    public GroupedOpenApi CompanyManagementApi() {
        return GroupedOpenApi.builder()
                .group("업체 관리 API")
                .packagesToScan("com.ctl.company")
                .build();
    }

    @Bean
    public GroupedOpenApi dailyReportApi() {
        return GroupedOpenApi.builder()
                .group("데일리 리포트 API")
                .packagesToScan("com.ctl.daily")
                .build();
    }

    @Bean
    public GroupedOpenApi ruleApi() {
        return GroupedOpenApi.builder()
                .group("공통 룰 API")
                .packagesToScan("com.ctl.rule")
                .build();
    }

    @Bean
    public GroupedOpenApi myApi() {
        return GroupedOpenApi.builder()
                .group("내 정보 API")
                .pathsToMatch("/api/my/**")
                .build();
    }

    @Bean
    public GroupedOpenApi ocrApi() {
        return GroupedOpenApi.builder()
                .group("OCR API")
                .packagesToScan("com.ctl.ocr")
                .build();
    }

    @Bean
    public GroupedOpenApi mailApi() {
        return GroupedOpenApi.builder()
                .group("MAIL API")
                .packagesToScan("com.ctl.mail")
                .build();
    }

    @Bean
    public GroupedOpenApi approvalApi() {
        return GroupedOpenApi.builder()
                .group("승인 처리 API")
                .packagesToScan("com.ctl.approval")
                .build();
    }

    @Bean
    public GroupedOpenApi companyInstructionApi() {
        return GroupedOpenApi.builder()
                .group("특이사항 API")
                .packagesToScan("com.ctl.special")
                .build();
    }

    @Bean
    public GroupedOpenApi dashboardApi() {
        return GroupedOpenApi.builder()
                .group("대시보드 API")
                .packagesToScan("com.ctl.dashboard")
                .build();
    }

    @Bean
    public GroupedOpenApi workProgressApi() {
        return GroupedOpenApi.builder()
                .group("업무 진행 현황 API")
                .packagesToScan("com.ctl.progress")
                .build();
    }

    @Bean
    public GroupedOpenApi sseApi() {
        return GroupedOpenApi.builder()
                .group("SSE API")
                .packagesToScan("com.ctl.sse")
                .build();
    }

    @Bean
    public GroupedOpenApi notificationApi() {
        return GroupedOpenApi.builder()
                .group("알림 API")
                .packagesToScan("com.ctl.notification")
                .build();
    }

    @Bean
    public GroupedOpenApi declarationApi() {
        return GroupedOpenApi.builder()
                .group("신고서 API")
                .packagesToScan("com.ctl.declaration")
                .build();
    }

    @Bean
    public GroupedOpenApi resultApi() {
        return GroupedOpenApi.builder()
                .group("최종 결과지 API")
                .packagesToScan("com.ctl.result")
                .build();
    }
}
