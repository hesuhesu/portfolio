package com.hanahearing.authentication.security;

import java.util.Arrays;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableMethodSecurity(prePostEnabled = true, securedEnabled = true)
@RequiredArgsConstructor
public class SecurityConfig {

	private final AuthenticationEntryPoint unauthorizedHandler;
	private final JwtAuthenticationFilter jwtRequestFilter;

	// TODO : 추가적으로 백엔드 url 나중에 정리할 필요 O
	private static final String[] SECURITY_WHITELIST = {
			// back url
			"/api/auth/**",
			"/api/user/signup",
			"/api/user/find-terms",
			"/api/user/check-id",
			"/api/user/auth-code/send/join/*",
			"/api/user/auth-code/send/missing/*",
			"/api/user/auth-code/verify/*",
			"/api/user/auth-code/find/*",
			"/api/user/validateUserInfo",
			"/api/user/auth-code/update",
			"/api/customer/sign/*",
			"/api/callmanager/recordings/*",
			"/api/sale/previewContractPrint",
			"/api/sale/requestMobilePaymentCheck",
			"/api/sale/requestPayment",
			"/api/sale/cancelPayment",
			"/ws/**",
			"/hanahearing/ws/**",
			// 모바일 EMA 자유기술 STT → Haiku 보정 (모바일 백엔드 서버 프록시)
			"/api/consultation/stt/transcript/refine",

			"/error",
			"/hanahearingFile/**",

			/* swagger */
			"/v3/api-docs",
			"/swagger-resources",
			"/swagger-resources/**",
			"/swagger-ui.html",
			"/swagger-ui/",

			"/actuator/health",

			// TODO: 테스트용
			"/api/sms/kakao/**",
			"/api/sms/brand/**",
	};

	private static final String[] ORIGINS_WHITELIST = {
			"http://localhost:8080",
			"http://g9soft.iptime.org:8090",
			"http://redcube.pw:8100",
			"http://localhost",
			"http://localhost:3000",
			"http://localhost:3001",
			"http://localhost:9137",
			"http://redcube.pw",
			"https://did.redcube.pw",
			"http://192.168.0.6:8100",
			"https://stdpay.inicis.com",
			"https://b040-183-101-174-140.ngrok-free.app",
			"http://133.186.146.213:8080/",
			"https://anos.io",
			"https://anos.io:8081",
			"https://www.anos.io",
			"https://hanacare.app",
			"https://www.hanacare.app",
			"http://192.168.0.32:3000",
			"https://hanacare.app"
	};

	// TODO: 메뉴 페이지 url 추가 시, IndexController 및 front RouterConfig에도 추가해줘야함
	private static final String[] FRONTEND_URL_LIST = {
			"/",
			"/login",
			"/login/**",
			"/publish/**",
			"/dashboard/**",
			"/customer/**",
			"/schedule/**",
			"/order/**",
			"/deposit/**",
			"/product/**",
			"/incoming/**",
			"/franchise/**",
			"/bill/**",
			"/account/**",
			"/tax/**",
			"/sms/**",
			"/statistics/**",
			"/setup/**",
			"/revenues/**",
			"/policy/**",
			"/board/**",
			"/sales/**",
			"/returns/**",
			"/insurance/**",
			"/repair/**",
			"/mobile/**",
			"/inquiry_privacy/**",
			"/member_term/**",
			"/inventory/**",
			"/inventory",

			// react
			"/index.html",
			"/static/**",
			"/image/**",
			"/favicon.ico",
			"/assets/**",
			"/templates/**",
			"/tinymce/**",
			"/hq_invoice/**",
			"/hq_invoice",
			"/hq_processing",
			"/hq_processing/**",
			"/incentive",
			"/incentive/**",
			"/trial/**",
			"/trial",
			"/app",
			"/app/**",
			"/service-journey-rollback"
	};

	private static final String[] SWAGGER_URL_LIST = {
			"/api-docs",
			"/api-docs/**",
			"/v3/api-docs",
			"/swagger-ui/**",
			"/swagger-ui/index.html",
			"/webjars/**",
			"/swagger-resources/**",
			"configuration/ui",
			"configuration/security",
			"/swagger-resources",
			"/v3/api-docs/**",
			"/manifest.json",
			"*.png",
			"*.svg"
	};

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
		http.csrf(AbstractHttpConfigurer::disable)
				.headers(AbstractHttpConfigurer::disable);

		http.formLogin(AbstractHttpConfigurer::disable)
				.httpBasic(AbstractHttpConfigurer::disable);

		http.cors(httpSecurityCorsConfigurer -> httpSecurityCorsConfigurer.configurationSource(
				corsConfigurationSource()));

		http.sessionManagement(
				session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

		http.authorizeHttpRequests(authorize -> authorize
				.requestMatchers(FRONTEND_URL_LIST).permitAll()
				.requestMatchers(SWAGGER_URL_LIST).permitAll()
				.requestMatchers(HttpMethod.GET, "/api/franchise").permitAll()
				.requestMatchers(SECURITY_WHITELIST).permitAll()
				.anyRequest().authenticated());

		http.exceptionHandling(exception -> exception.authenticationEntryPoint(unauthorizedHandler));
		http.addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);

		return http.build();
	}


	@Bean
	public CorsConfigurationSource corsConfigurationSource() {
		CorsConfiguration configuration = new CorsConfiguration();
		configuration.setAllowedOrigins(Arrays.asList(ORIGINS_WHITELIST));
		configuration.setAllowedMethods(
				Arrays.asList("HEAD", "POST", "GET", "DELETE", "PUT", "PATCH", "OPTIONS"));
		configuration.setAllowedHeaders(List.of("*"));
		configuration.setAllowCredentials(true);

		UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
		source.registerCorsConfiguration("/**", configuration);
		return source;
	}

	// NOTE : 이렇게 해도 안됨..
//    @Bean
//    public CorsConfigurationSource corsConfigurationSource() {
//        return request -> {
//            String origin = request.getHeader("Origin");
//
//            CorsConfiguration config = new CorsConfiguration();
//            if (origin != null && origin.matches("https://[a-z0-9]+\\.ngrok-free\\.app")) {
//                config.addAllowedOrigin(origin);
//            } else if (Arrays.asList(ORIGINS_WHITELIST).contains(origin)) {
//                config.addAllowedOrigin(origin);
//            }
//
//            config.setAllowedMethods(Arrays.asList("HEAD", "POST", "GET", "DELETE", "PUT", "OPTIONS"));
//            config.setAllowedHeaders(List.of("*"));
//            config.setAllowCredentials(true);
//
//            return config;
//        };
//    }

	@Bean
	public PasswordEncoder passwordEncoder() {
		return new BCryptPasswordEncoder();
	}

	@Bean
	public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
			throws Exception {

		return config.getAuthenticationManager();
	}


}
