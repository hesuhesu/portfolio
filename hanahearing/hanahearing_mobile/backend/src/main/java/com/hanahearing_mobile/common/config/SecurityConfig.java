package com.hanahearing_mobile.common.config;

import com.hanahearing_mobile.common.config.security.AuthenticationEntryPoint;
import com.hanahearing_mobile.common.config.security.JwtAuthenticationFilter;
import jakarta.servlet.DispatcherType;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Stream;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.security.web.util.matcher.RequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@Profile("!test")
@EnableMethodSecurity(prePostEnabled = true)
@RequiredArgsConstructor
public class SecurityConfig {

	private final AuthenticationEntryPoint unauthorizedHandler;
	private final JwtAuthenticationFilter jwtAuthenticationFilter;

	private static final String[] SECURITY_WHITELIST = {
			"/api/auth/**",
			"/api/account/summaries",
			"/api/account/fcm-token",
			"/api/terms",
			"/api/test/fcm/**",
			"/api/health",
			"/api/health/**",
			"/ws/**",
			"/hanahearingFile/**",
			"/error",
			"/v3/api-docs",
			"/v3/api-docs/**",
			"/swagger-resources",
			"/swagger-resources/**",
			"/swagger-ui.html",
			"/swagger-ui/**",
			"/webjars/**",
	};

	private static final String[] ORIGINS_WHITELIST = {
			"http://localhost:3000", // 로컬 아노스
			"http://localhost:3001", // 로컬 모바일
			"http://localhost:8080",
			"http://localhost:9137", // 로컬 아노스
			"http://localhost:9138", // 로컬 모바일
			"https://did.redcube.pw",
			"http://redcube.pw:8100",
			"https://hanacare.app",
			"https://www.hanacare.app",
	};

	private static final String[] FRONTEND_URL_LIST = {
			"/",
			"/splash",
			"/splash/**",
			"/login",
			"/login/**",
			"/login/otp",
			"/login/listening-record",
			"/login/listening-record/complete",
			"/login/listening-record/free-comment",
			"/login/fitting-guide",
			"/listening-record",
			"/listening-record/**",
			"/home",
			"/home/**",
			"/home/point",
			"/home/listening-record",
			"/home/listening-record/survey",
			"/home/listening-record/free-comment",
			"/home/listening-record/complete",
			"/home/listening-record/practice",
			"/home/listening-record/practice/complete",
			"/home/listening-record/practice/free-comment",
			"/home/listening-record/fitting-guide",
			"/mycare_journey",
			"/mycare_document",
			"/mycare_document_modal",
			"/myhearing",
			"/myhearing/**",
			"/ema/**",
			"/publish",
			"/publish/**",
			"/not_found",

			// react static (IndexController SPA 경로와 별도 — 정적 파일만)
			"/index.html",
			"/static/**",
			"/css/**",
			"/js/**",
			"/image/**",
			"/favicon.ico",
			"/favicon.svg",
			"/assets/**",
			"/templates/**",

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
				.headers(AbstractHttpConfigurer::disable)
				.formLogin(AbstractHttpConfigurer::disable)
				.httpBasic(AbstractHttpConfigurer::disable)
				.anonymous(AbstractHttpConfigurer::disable)
				.cors(cors -> cors.configurationSource(corsConfigurationSource()))
				.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
				.authorizeHttpRequests(authorize -> authorize
						.dispatcherTypeMatchers(
								DispatcherType.FORWARD,
								DispatcherType.ERROR,
								DispatcherType.ASYNC)
						.permitAll()
						.requestMatchers(FRONTEND_URL_LIST).permitAll()
						.requestMatchers(SWAGGER_URL_LIST).permitAll()
						.requestMatchers(SECURITY_WHITELIST).permitAll()
						.anyRequest().authenticated())
				.exceptionHandling(exception -> exception.authenticationEntryPoint(unauthorizedHandler))
				.addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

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

	/** SPA·정적 리소스는 Security 필터 체인 자체를 타지 않음(AnonymousAuthenticationFilter 재귀 방지) */
	@Bean
	public WebSecurityCustomizer webSecurityCustomizer() {
		RequestMatcher[] ignored = Stream.concat(
						Arrays.stream(FRONTEND_URL_LIST),
						Arrays.stream(SWAGGER_URL_LIST))
				.map(AntPathRequestMatcher::new)
				.toArray(RequestMatcher[]::new);

		return (web) -> web.ignoring().requestMatchers(ignored);
	}
}
