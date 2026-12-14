package com.healingsam.angeljournal.common.aspect;

import com.healingsam.angeljournal.common.annotation.RateLimited;
import com.healingsam.angeljournal.common.service.RateLimitingService;
import com.healingsam.angeljournal.user.exception.CommonException;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;
import org.springframework.web.server.ResponseStatusException;

import java.lang.reflect.Method;

/**
 * Rate Limiting을 위한 AOP Aspect
 */
@Aspect
@Component
@RequiredArgsConstructor
@Slf4j
public class RateLimitingAspect {

    private final RateLimitingService rateLimitingService;

    /**
     * Rate Limiting 적용
     */
    @Around("@annotation(com.healingsam.angeljournal.common.annotation.RateLimited)")
    public Object rateLimit(ProceedingJoinPoint joinPoint) throws Throwable {
        ServletRequestAttributes attributes = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attributes == null) {
            return joinPoint.proceed();
        }

        HttpServletRequest request = attributes.getRequest();
        String clientIp = getClientIp(request);
        
        // 어노테이션에서 설정값 읽기
        MethodSignature signature = (MethodSignature) joinPoint.getSignature();
        Method method = signature.getMethod();
        RateLimited rateLimited = method.getAnnotation(RateLimited.class);
        
        int maxRequests = rateLimited.maxRequests();
        long timeWindow = rateLimited.timeWindow();
        
        // Rate Limiting 체크
        boolean allowed = rateLimitingService.isAllowed(clientIp, maxRequests, timeWindow);
        
        if (!allowed) {
            log.warn("Rate limit 초과 - IP: {}, Method: {}, maxRequests: {}, timeWindow: {}s", 
                clientIp, joinPoint.getSignature().getName(), maxRequests, timeWindow);
            throw new CommonException(
                "요청 횟수를 초과했습니다. 잠시 후 다시 시도해주세요.", HttpStatus.TOO_MANY_REQUESTS);
        }

        return joinPoint.proceed();
    }

    private String getClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("WL-Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        return ip;
    }
}
