package com.hanahearing.consultation.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.*;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class SlackFileService {
    private final RestClient restClient;

    public void uploadImage(String channelId, String initialComment, MultipartFile file) {
        try {
            byte[] bytes = file.getBytes();
            String fileName = file.getOriginalFilename() == null ? "image.png" : file.getOriginalFilename();

            // 1) 업로드 URL 발급
            MultiValueMap<String, String> formData = new LinkedMultiValueMap<>();
            formData.add("filename", fileName);
            formData.add("length", String.valueOf(bytes.length));

            GetUploadUrlRes step1Res = restClient.post()
                    .uri("/files.getUploadURLExternal")
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(formData)
                    .retrieve()
                    .body(GetUploadUrlRes.class);

//            log.info("slack upload request filename={}, length={}", fileName, bytes.length);


            if (step1Res == null || !step1Res.isOk()) {
                throw new IllegalStateException("Slack 업로드 URL 발급 실패: "
                        + (step1Res == null ? "null response" : step1Res.getError()));
            }

            log.info("slack upload request dto={}", new ObjectMapper().writeValueAsString(step1Res));

            // 2) Slack이 준 upload_url 로 파일 바이트 업로드
            RestClient.create().post()
                    .uri(step1Res.getUploadUrl())
                    .contentType(MediaType.APPLICATION_OCTET_STREAM)
                    .body(bytes)
                    .retrieve()
                    .toBodilessEntity();

            // 3) 업로드 완료 + 채널 공유
            CompleteUploadReq step3Req = CompleteUploadReq.builder()
                    .files(List.of(
                            CompleteUploadReq.FileItem.builder()
                                    .id(step1Res.getFileId())
                                    .title(fileName)
                                    .build()
                    ))
                    .channelId(channelId)
                    .initialComment(initialComment)
                    .build();

            CompleteUploadRes step3Res = restClient.post()
                    .uri("/files.completeUploadExternal")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(step3Req)
                    .retrieve()
                    .body(CompleteUploadRes.class);

            log.info("slack upload request dto={}", new ObjectMapper().writeValueAsString(step3Res));

            if (step3Res == null || !step3Res.isOk()) {
                throw new IllegalStateException("Slack 파일 업로드 완료 실패: "
                        + (step3Res == null ? "null response" : step3Res.getError()));
            }

        } catch (Exception e) {
            log.error("Slack 이미지 업로드 실패", e);
            throw new IllegalStateException("Slack 이미지 업로드 실패", e);
        }
    }

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class GetUploadUrlReq {
        private String filename;
        private Long length;
    }

    @Getter
    @Setter
    public static class GetUploadUrlRes {
        private boolean ok;
        private String error;
        private String upload_url;
        private String file_id;

        public String getUploadUrl() {
            return upload_url;
        }

        public String getFileId() {
            return file_id;
        }
    }

    @Getter
    @Setter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class CompleteUploadReq {
        private List<FileItem> files;
        private String channelId;
        private String initialComment;

        @Getter
        @Setter
        @Builder
        @NoArgsConstructor
        @AllArgsConstructor
        public static class FileItem {
            private String id;
            private String title;
        }
    }

    @Getter
    @Setter
    public static class CompleteUploadRes {
        private boolean ok;
        private String error;
    }

}
