package com.hanahearing.common.utils;

import jakarta.servlet.http.HttpServletRequest;

/**
 * HTTP 요청 관련 유틸리티
 */
public class RequestUtils {

    /**
     * 클라이언트 IP 주소 추출
     * 프록시, 로드밸런서 등을 거친 경우에도 실제 클라이언트 IP를 추출합니다.
     *
     * @param request HttpServletRequest 객체
     * @return 클라이언트 IP 주소
     */
    public static String extractClientIp(HttpServletRequest request) {
        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("WL-Proxy-Client-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("HTTP_CLIENT_IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("HTTP_X_FORWARDED_FOR");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }

        // X-Forwarded-For는 여러 IP가 쉼표로 구분될 수 있음 (첫 번째가 실제 클라이언트 IP)
        if (ip != null && ip.contains(",")) {
            ip = ip.split(",")[0].trim();
        }

        // IPv6 localhost를 IPv4로 변환
        if ("0:0:0:0:0:0:0:1".equals(ip)) {
            ip = "127.0.0.1";
        }

        // 길이 제한 (IPv6 최대 길이 45자)
        if (ip != null && ip.length() > 45) {
            ip = ip.substring(0, 45);
        }

        return ip != null ? ip : "unknown";
    }
}
