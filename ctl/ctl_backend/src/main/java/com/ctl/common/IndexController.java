package com.ctl.common;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.server.ResponseStatusException;

/**
 * SPA fallback — 프론트 라우트를 등록하고 GET 요청을 index.html로 전달.
 * 정적 파일(/assets 등)은 Spring Boot 기본 static 리소스 핸들러가 처리한다.
 */
@Controller
public class IndexController {

    @GetMapping(value = {
            "/",
            "/not_found",
            "/not_found/**",

            // /login/** 는 /api/auth/login 과 충돌해 POST 405 발생 → {*path} 패턴만 사용
            "/login",
            "/login/{*path}",
            "/publish/**",
            "/mainpage/**",
            "/daily-report/**",
            "/shipping-document-management/**",
            "/significant/**",
            "/work-process-status/**",
            "/approval-management/**",
            "/user-management/**",
            "/common-role-management/**",
            "/business-management/**",
            "/privacy-policy/**",
            "/terms-of-service/**"
    })
    public String forward(HttpServletRequest request) {
        String servletPath = request.getServletPath();
        if (isBackendReservedPath(servletPath)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        return "forward:/index.html";
    }

    /**
     * API·문서·파일 서버 경로는 SPA fallback 대상이 아님
     */
    private static boolean isBackendReservedPath(String path) {
        return path.startsWith("/api/")
                || path.startsWith("/v3/")
                || path.startsWith("/swagger")
                || path.startsWith("/kmacFile/");
    }
}
