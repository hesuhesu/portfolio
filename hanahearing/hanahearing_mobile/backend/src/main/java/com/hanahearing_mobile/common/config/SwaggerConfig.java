package com.hanahearing_mobile.common.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springdoc.core.models.GroupedOpenApi;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
@Profile({"local", "dev"})
@OpenAPIDefinition(
		info = @Info(
				title = "Hanahearing Mobile API",
				version = "1.0.0",
				description = "Hanahearing Mobile"
		),
		security = @SecurityRequirement(name = "Authorization")
)
@SecurityScheme(
		name = "Authorization",
		type = SecuritySchemeType.HTTP,
		scheme = "bearer",
		bearerFormat = "JWT"
)
public class SwaggerConfig {

	@Bean
	public GroupedOpenApi mainApi() {
		return GroupedOpenApi.builder()
				.group("Swagger 메인")
				.packagesToScan("com.hanahearing_mobile")
				.build();
	}

//	@Bean
//	public GroupedOpenApi productApi() {
//		return GroupedOpenApi.builder()
//				.group("상품 관리")
//				.packagesToScan("com.hanahearing.product")
//				.build();
//	}
}
