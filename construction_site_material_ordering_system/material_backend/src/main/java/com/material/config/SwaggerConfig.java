package com.material.config;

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
        title = "Material API",
        version = "1.0.0",
        description = "construction_site_material_ordering_system"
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
    public GroupedOpenApi commonApi() {
        return GroupedOpenApi.builder()
                .group("공통 API")
                .packagesToScan("com.material.common")
                .build();
    }

 	@Bean
    public GroupedOpenApi adminApi() {
        return GroupedOpenApi.builder()
                .group("관리자 API")
                .packagesToScan("com.material.admin")
                .build();
    }

    @Bean
    public GroupedOpenApi userApi() {
        return GroupedOpenApi.builder()
                .group("로그인/회원가입 API")
                .packagesToScan("com.material.user")
                .build();
    }

    @Bean
    public GroupedOpenApi companyApi() {
        return GroupedOpenApi.builder()
                .group("회사관리 API")
                .packagesToScan("com.material.company")
                .build();
    }
    
    @Bean
    public GroupedOpenApi siteApi() {
        return GroupedOpenApi.builder()
                .group("현장관리 API")
                .packagesToScan("com.material.site")
                .build();
    }
    
    @Bean
    public GroupedOpenApi teamApi() {
        return GroupedOpenApi.builder()
                .group("팀 관리 API")
                .packagesToScan("com.material.team")
                .build();
    }
    
    @Bean
    public GroupedOpenApi memberApi() {
        return GroupedOpenApi.builder()
                .group("멤버 관리 API")
                .packagesToScan("com.material.member")
                .build();
    }
    
    @Bean
    public GroupedOpenApi vendorApi() {
        return GroupedOpenApi.builder()
                .group("거래처 관리 API")
                .packagesToScan("com.material.vendor")
                .build();
    }
    
    @Bean
    public GroupedOpenApi mypageApi() {
        return GroupedOpenApi.builder()
                .group("마이페이지 API")
                .packagesToScan("com.material.mypage")
                .build();
    }

    @Bean
    public GroupedOpenApi materialApi() {
        return GroupedOpenApi.builder()
                .group("자재 API")
                .packagesToScan("com.material.material")
                .build();
    }

    @Bean
    public GroupedOpenApi purchaseApi() {
        return GroupedOpenApi.builder()
                .group("구매 요청 API")
                .packagesToScan("com.material.purchase")
                .build();
    }

    @Bean
    public GroupedOpenApi inquiryApi() {
        return GroupedOpenApi.builder()
                .group("문의 API")
                .packagesToScan("com.material.inquiry")
                .build();
    }

    @Bean
    public GroupedOpenApi searchFailHistoryApi() {
        return GroupedOpenApi.builder()
                .group("검색 실패 API")
                .packagesToScan("com.material.searchfail")
                .build();
    }

    @Bean
    public GroupedOpenApi dashboardApi() {
        return GroupedOpenApi.builder()
                .group("대시보드 API")
                .packagesToScan("com.material.dashboard")
                .build();
    }

    @Bean
    public GroupedOpenApi notificationApi() {
        return GroupedOpenApi.builder()
                .group("알림 API")
                .packagesToScan("com.material.notification")
                .build();
    }
}

