package com.healingsam.angeljournal.common.config;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.Map;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.util.CollectionUtils;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;
import org.springframework.web.util.UriUtils;

@Slf4j
@Service
@RequiredArgsConstructor
public class RestTemplateService {

    private final RestTemplate restTemplate;

    public <T> ResponseEntity<T> get2(
        String url,
        Map<String, String> params,
        Class<T> responseType
    ) {
        UriComponentsBuilder builder =
            UriComponentsBuilder.fromHttpUrl(url);

        if (params != null && !params.isEmpty()) {
            params.forEach(builder::queryParam);
        }

        URI uri = builder.build().encode().toUri();

        log.info("[GET] {}", uri);

        try {
            return restTemplate.exchange(
                uri,
                HttpMethod.GET,
                HttpEntity.EMPTY,
                responseType
            );
        } catch (ResourceAccessException e) {
            log.error("외부 API 연결 실패: {}", uri, e);
            throw e;
        }
    }

    public <T> ResponseEntity<T> get(
        String url,
        Map<String, String> params,
        Class<T> responseType
    ) {
        UriComponentsBuilder builder =
            UriComponentsBuilder.fromHttpUrl(url);

        if (params != null && !params.isEmpty()) {
            params.forEach((k, v) -> {
                String encodedValue = UriUtils.encode(v, StandardCharsets.UTF_8);
                builder.queryParam(k, encodedValue);
            });
        }

        URI uri = builder.build(true).toUri();

        log.info("[GET] {}", uri);

        try {
            return restTemplate.exchange(
                uri,
                HttpMethod.GET,
                HttpEntity.EMPTY,
                responseType
            );
        } catch (ResourceAccessException e) {
            log.error("외부 API 연결 실패: {}", uri, e);
            throw e;
        }
    }

    public Map<String, String> get(String url,
        Map<String, String> params) {

        UriComponentsBuilder builder = UriComponentsBuilder.fromHttpUrl(url);

        if (params != null && !params.isEmpty()) {
            MultiValueMap<String, String> multiValueMap = new LinkedMultiValueMap<>();
            params.forEach(multiValueMap::add);
            builder.queryParams(multiValueMap);
        }

        URI uri = builder.build().toUri();

        log.info("🌐 [GET] {}", uri);

        return restTemplate.exchange(uri, HttpMethod.GET, null, Map.class).getBody();
    }


    public <T> ResponseEntity<T> post(String url, Object requestBody, Class<T> responseType) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Object> entity = new HttpEntity<>(requestBody, headers);

        log.info("🌐 [POST] {}", url);
        return restTemplate.exchange(url, HttpMethod.POST, entity, responseType);
    }


    public <T> ResponseEntity<T> put(String url, Object requestBody, Class<T> responseType) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Object> entity = new HttpEntity<>(requestBody, headers);

        log.info("🌐 [PUT] {}", url);
        return restTemplate.exchange(url, HttpMethod.PUT, entity, responseType);
    }


    public <T> ResponseEntity<T> delete(String url, Object requestBody, Class<T> responseType) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Object> entity = new HttpEntity<>(requestBody, headers);

        log.info("🌐 [DELETE] {}", url);
        return restTemplate.exchange(url, HttpMethod.DELETE, entity, responseType);
    }
}
