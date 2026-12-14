package com.material.user.auth.dto.service;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestTemplate;

import com.material.common.exception.CommonExceptions;
import com.material.common.exception.enums.ExceptionEnum;
import com.material.company.mapper.CompanyMapper;
import com.material.security.JwtTokenProvider;
import com.material.user.auth.dto.req.SignInWithKakaoReq;
import com.material.user.auth.dto.res.LoginRes;
import com.material.user.auth.mapper.AuthMapper;

import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class KakaoAuthService {

	@Value("${kakao.client-id}")
    private String kakaoClientId;

    @Value("${kakao.client-secret}")
    private String kakaoClientSecret;

    @Value("${kakao.redirect-uri}")
    private String defaultRedirectUri;
    
    private final RestTemplate restTemplate = new RestTemplate();
    
    public Map<String, Object> getKakaoToken(String code) {

        String url = "https://kauth.kakao.com/oauth/token";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        MultiValueMap<String, String> params = new LinkedMultiValueMap<>();
        params.add("grant_type", "authorization_code");
        params.add("client_id", kakaoClientId);
        params.add("redirect_uri", defaultRedirectUri);
        params.add("code", code);
        params.add("client_secret", kakaoClientSecret);

        HttpEntity<MultiValueMap<String, String>> entity = new HttpEntity<>(params, headers);

        try {
            ResponseEntity<Map> response = restTemplate.postForEntity(url, entity, Map.class);
            return response.getBody();

        } catch (HttpClientErrorException e) {
            // 💥 카카오가 보내주는 에러 메시지를 그대로 로그에 찍음
            log.error("Kakao Token API 오류 상태: {}", e.getStatusCode());
            log.error("Kakao Token API 오류 응답: {}", e.getResponseBodyAsString());
            throw e;

        } catch (Exception e) {
            log.error("Kakao Token API 알 수 없는 오류: {}", e.getMessage());
            throw e;
        }
    }


    // ───────────────────────────────────────────────
    // 카카오 사용자 정보 조회
    // ───────────────────────────────────────────────
    public Map<String, Object> getKakaoUserInfo(String accessToken) {

        var headers = new org.springframework.http.HttpHeaders();
        headers.add("Authorization", "Bearer " + accessToken);

        var entity = new org.springframework.http.HttpEntity<>(headers);

        return restTemplate.postForObject(
                "https://kapi.kakao.com/v2/user/me",
                entity,
                Map.class
        );
    }

}
