package com.healingsam.angeljournal.user.authentication.security;

import static org.springframework.security.web.util.matcher.RegexRequestMatcher.regexMatcher;

//import com.healingsam.angeljournal.common.interceptor.SuccessInterceptor;
import jakarta.servlet.DispatcherType;
import java.util.Arrays;
import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityCustomizer;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.healingsam.angeljournal.user.auth.enums.Role;

import lombok.RequiredArgsConstructor;

@Configuration
@EnableMethodSecurity(prePostEnabled = true, securedEnabled = true)
@RequiredArgsConstructor
public class SecurityConfig {

    private final AuthenticationEntryPoint unauthorizedHandler;
    private final JwtAuthenticationFilter jwtRequestFilter;

    // TODO : 추가적으로 백엔드 url 나중에 정리할 필요 O
    private static final String[] SECURITY_WHITELIST = {
        // back url,
        "/example/",
        "/api/test/**",
        "/api/auth/**",
        "/api/school/search/**",
        "/api/school/select/**",
        "/api/email-verification/**",
        "/api/sms-verification/**",
//        "/api/school/search",
        "/api/file/download/**",
        "/api/survey/*/answer",
        "/api/survey",
        "/api/file/common",

        "/error",

        /* swagger */
        "/v3/api-docs",
        "/swagger-resources",
        "/swagger-resources/**",
        "/swagger-ui.html",
        "/swagger-ui/"
    };

    private static final String[] ORIGINS_WHITELIST = {
        "http://localhost:8080",
        "http://localhost:5173",
        "http://redcube.pw:8100",
        "https://b040-183-101-174-140.ngrok-free.app",
        "https://www.1004ilg.net",
        "https://1004ilg.net",
        "http://192.168.0.6:8100",
        "http://27.96.150.20:8080"
    };

    // TODO: 메뉴 페이지 url 추가 시, IndexController 및 front RouterConfig에도 추가해줘야함
    private static final String[] FRONTEND_URL_LIST = {
        "/login",
        "/login/**",
        "/publish/**",
        "/home",
        "/health-check",
        "/kio",
        "/Kio",
        "/menu/**",
        "/basic-data/**",
        "/medicine-management/**",
        "/tocare-special-management/**",
        "/usage-status/**",
        "/search-total/**",
        "/community/**",
        "/admin-page/**",
        "/survey/**",
        "/",
        "/privacy",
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

//        "/{path:^(?!api|static|assets|js|css|favicon\\.ico).*$}",
//        "/**/{path:^(?!api|static|assets|js|css|favicon\\.ico).*$}"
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
            .dispatcherTypeMatchers(DispatcherType.ASYNC).permitAll()
            .requestMatchers(regexMatcher("^/api/survey/\\d+$")).permitAll()
            .requestMatchers("/api/auth/key").authenticated()
            .requestMatchers(FRONTEND_URL_LIST).permitAll()
            .requestMatchers(SWAGGER_URL_LIST).permitAll()
            .requestMatchers(SECURITY_WHITELIST).permitAll()
            .requestMatchers("/api/owner/**").hasRole(Role.OWNER.name())
            .anyRequest().authenticated()); // 임시 허용

        http.exceptionHandling(
            exception -> exception.authenticationEntryPoint(unauthorizedHandler));
        http.addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);

//        http.addFilterAfter(successInterceptor, JwtAuthenticationFilter.class);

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

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config)
        throws Exception {

        return config.getAuthenticationManager();
    }

    @Bean
    public WebSecurityCustomizer webSecurityCustomizer() {
        return (web) -> web.ignoring().requestMatchers(
            new AntPathRequestMatcher("/assets/**"),
            new AntPathRequestMatcher("/static/**"),
            new AntPathRequestMatcher("/css/**"),
            new AntPathRequestMatcher("/js/**"),
            new AntPathRequestMatcher("/image/**"),
            new AntPathRequestMatcher("/favicon.ico"),
            new AntPathRequestMatcher("/templates/**"),
            new AntPathRequestMatcher("/tinymce/**")
        );
    }


}
