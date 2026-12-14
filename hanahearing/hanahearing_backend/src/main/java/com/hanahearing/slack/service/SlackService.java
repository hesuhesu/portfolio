package com.hanahearing.slack.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hanahearing.slack.dto.req.SlackMessageReq;
import com.hanahearing.slack.dto.res.SlackMessageRes;
import java.util.List;
import java.util.Map;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

@Service
@Slf4j
public class SlackService {
    private final RestClient restClient;
    private final RestClient plainRestClient;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public SlackService(@Value("${slack.bot-token}") String botToken) {
        this.restClient = RestClient.builder()
                .baseUrl("https://slack.com/api")
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + botToken)
                .defaultHeader(HttpHeaders.CONTENT_TYPE, "application/json; charset=utf-8")
                .build();
        this.plainRestClient = RestClient.builder().build();
    }

    public void sendMessage(String channelId, String text) {
        SlackMessageReq request = SlackMessageReq.builder()
                .channel(channelId)
                .text(text)
                .build();

        try {
            SlackMessageRes response = restClient.post()
                    .uri("/chat.postMessage")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(request)
                    .retrieve()
                    .body(SlackMessageRes.class);

            if (response == null) {
                log.error("Slack 응답이 없습니다.");
                throw new IllegalStateException("Slack 응답이 없습니다.");
            }

            if (!response.isOk()) {
                log.error("Slack 전송 실패: {}", response.getError());
                throw new IllegalStateException("Slack 전송 실패: " + response.getError());
            }
        } catch (RestClientResponseException e) {
            log.error("Slack HTTP 호출 실패: {}", e.getResponseBodyAsString(), e);
            throw new IllegalStateException("Slack HTTP 호출 실패: " + e.getResponseBodyAsString(), e);
        }
    }

    public void sendImage(String channelId, String filename, byte[] bytes, String contentType, String initialComment) {
        try {
            // 1) 업로드 URL 발급
            Map<String, Object> getUrlResponse = restClient.post()
                    .uri("/files.getUploadURLExternal")
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(formForGetUploadUrl(filename, bytes.length))
                    .retrieve()
                    .body(Map.class);

            validateOk(getUrlResponse, "Slack 업로드 URL 발급");
            String uploadUrl = asString(getUrlResponse.get("upload_url"));
            String fileId = asString(getUrlResponse.get("file_id"));
            if (uploadUrl.isBlank() || fileId.isBlank()) {
                throw new IllegalStateException("Slack 업로드 URL/파일 ID가 비어 있습니다.");
            }

            // 2) 업로드 URL로 바이너리 업로드
            plainRestClient.post()
                    .uri(uploadUrl)
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .body(bytes)
                    .retrieve()
                    .toBodilessEntity();

            // 3) 업로드 완료 + 채널에 게시(이미지가 상단, initial_comment에 보고서)
            Map<String, Object> completeResponse = restClient.post()
                    .uri("/files.completeUploadExternal")
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(formForCompleteUpload(fileId, filename, channelId, initialComment))
                    .retrieve()
                    .body(Map.class);
            validateOk(completeResponse, "Slack 이미지 업로드 완료");
        } catch (RestClientResponseException e) {
            log.error("Slack 이미지 업로드 HTTP 실패: {}", e.getResponseBodyAsString(), e);
            throw new IllegalStateException("Slack 이미지 업로드 HTTP 실패: " + e.getResponseBodyAsString(), e);
        }
    }

    private static String asString(Object value) {
        return value == null ? "" : String.valueOf(value);
    }

    private static void validateOk(Map<String, Object> response, String action) {
        if (response == null) {
            throw new IllegalStateException(action + " 응답이 없습니다.");
        }
        Object ok = response.get("ok");
        if (!(ok instanceof Boolean) || !((Boolean) ok)) {
            String error = asString(response.get("error"));
            throw new IllegalStateException(action + " 실패: " + error);
        }
    }

    private static MultiValueMap<String, String> formForGetUploadUrl(String filename, int length) {
        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        form.add("filename", filename);
        form.add("length", String.valueOf(length));
        return form;
    }

    private MultiValueMap<String, String> formForCompleteUpload(String fileId, String filename, String channelId, String initialComment) {
        MultiValueMap<String, String> form = new LinkedMultiValueMap<>();
        try {
            form.add("files", objectMapper.writeValueAsString(List.of(Map.of("id", fileId, "title", filename))));
        } catch (Exception e) {
            throw new IllegalStateException("Slack files 파라미터 직렬화 실패", e);
        }
        if (channelId != null && !channelId.isBlank()) {
            form.add("channel_id", channelId);
        }
        if (initialComment != null && !initialComment.isBlank()) {
            form.add("initial_comment", initialComment);
        }
        return form;
    }
}
