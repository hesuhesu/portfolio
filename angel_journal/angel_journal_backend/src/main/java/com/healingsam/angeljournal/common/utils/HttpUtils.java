package com.healingsam.angeljournal.common.utils;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.util.StringUtils;

import java.net.InetAddress;
import java.net.UnknownHostException;

public class HttpUtils {

    // User-Agent 헤더에서 브라우저 이름 추춣
    public static String getBrowserName(String userAgent) {
        if(!StringUtils.hasText(userAgent))
        if(!StringUtils.hasText(userAgent))
            return "Unknown";

        userAgent = userAgent.toLowerCase();

        if (userAgent.contains("edg")) {
            return "Microsoft Edge";
        } else if (userAgent.contains("opr") || userAgent.contains("opera")) {
            return "Opera";
        } else if (userAgent.contains("chrome")) {
            return "Google Chrome";
        } else if (userAgent.contains("safari")) {
            return "Safari";
        } else if (userAgent.contains("firefox")) {
            return "Firefox";
        } else if (userAgent.contains("msie") || userAgent.contains("trident")) {
            return "Internet Explorer";
        } else {
            return "Unknown";
        }
    }

    // 클라이언트가 로컬 주소인지 확인
    public static boolean isLocalAddress(HttpServletRequest request) {
        try {
            String ip = getClientIpAddress(request);
            InetAddress inetAddress = InetAddress.getByName(ip);

            return inetAddress.isAnyLocalAddress()     // 0.0.0.0
                || inetAddress.isLoopbackAddress()     // 127.0.0.1, ::1
                || inetAddress.isLinkLocalAddress()    // 169.254.x.x
                || inetAddress.isSiteLocalAddress();   // 10.x.x.x, 172.16~31.x.x, 192.168.x.x
        } catch (UnknownHostException e) {
            return false;
        }
    }

    // 클라이언트가 로컬 주소인지 확인
    public static boolean isLocalAddress(String address) {
        try {
            InetAddress inetAddress = InetAddress.getByName(address);

            return inetAddress.isAnyLocalAddress()     // 0.0.0.0
                || inetAddress.isLoopbackAddress()     // 127.0.0.1, ::1
                || inetAddress.isLinkLocalAddress()    // 169.254.x.x
                || inetAddress.isSiteLocalAddress();   // 10.x.x.x, 172.16~31.x.x, 192.168.x.x
        } catch (UnknownHostException e) {
            return false;
        }
    }

    /**
     * 클라이언트의 실제 IP 주소를 가져옵니다.
     * 프록시, 로드밸런서 환경을 고려하여 여러 헤더를 순차적으로 확인합니다.
     *
     * @param request HttpServletRequest
     * @return 클라이언트 IP 주소
     */
    public static String getClientIpAddress(HttpServletRequest request) {
        if (request == null) {
            return "unknown";
        }

        String ip = request.getHeader("X-Forwarded-For");
        if (isValidIp(ip)) {
            // X-Forwarded-For는 여러 프록시를 거칠 경우 "client, proxy1, proxy2" 형태
            // 첫 번째가 실제 클라이언트 IP
            return ip.split(",")[0].trim();
        }

        ip = request.getHeader("Proxy-Client-IP");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("WL-Proxy-Client-IP");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("HTTP_X_FORWARDED_FOR");
        if (isValidIp(ip)) {
            return ip.split(",")[0].trim();
        }

        ip = request.getHeader("HTTP_X_FORWARDED");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("HTTP_X_CLUSTER_CLIENT_IP");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("HTTP_CLIENT_IP");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("HTTP_FORWARDED_FOR");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("HTTP_FORWARDED");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("HTTP_VIA");
        if (isValidIp(ip)) {
            return ip;
        }

        ip = request.getHeader("REMOTE_ADDR");
        if (isValidIp(ip)) {
            return ip;
        }

        // 최종 fallback
        ip = request.getRemoteAddr();
        return (ip != null && !ip.isEmpty()) ? ip : "unknown";
    }

    /**
     * IP 주소가 유효한지 확인합니다.
     *
     * @param ip IP 주소 문자열
     * @return 유효하면 true, 아니면 false
     */
    private static boolean isValidIp(String ip) {
        return ip != null && !ip.isEmpty() && !"unknown".equalsIgnoreCase(ip);
    }
}
