package com.hanahearing.consultation.service;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.auth.oauth2.ServiceAccountCredentials;
import com.google.cloud.storage.BlobId;
import com.google.cloud.storage.BlobInfo;
import com.google.cloud.storage.Storage;
import com.google.cloud.storage.StorageOptions;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.time.LocalDate;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class GcsService {
    @Value("${consultation.stt.gcs.bucket}")
    private String bucketName;

    @Value("${google.cloud.project-id:}")
    private String projectId;

    @Value("${google.cloud.credentials-file:classpath:gcs2.json}")
    private Resource googleCredentialsFile;

    public String uploadConsultationAudio(MultipartFile file) {
        try {
            if (file == null || file.isEmpty()) {
                throw new IllegalStateException("업로드할 파일이 비어 있습니다.");
            }

            String originalName = file.getOriginalFilename();
            String extension = extractExtension(originalName);
            LocalDate now = LocalDate.now();

            String objectName = "stt/"
                    + now.getYear()
                    + "/"
                    + String.format("%02d", now.getMonthValue())
                    + "/"
                    + UUID.randomUUID()
                    + (extension.isBlank() ? "" : "." + extension);

            GoogleCredentials credentials = loadCredentials();

            Storage storage = StorageOptions.newBuilder()
                    .setCredentials(credentials)
                    .setProjectId(projectId)
                    .build()
                    .getService();

            byte[] bytes = file.getBytes();

            BlobId blobId = BlobId.of(bucketName, objectName);
            BlobInfo blobInfo = BlobInfo.newBuilder(blobId)
                    .setContentType(resolveContentType(extension))
                    .build();

            storage.create(blobInfo, bytes);

            return "gs://" + bucketName + "/" + objectName;
        } catch (Exception e) {
            log.error("GCS 파일 업로드 실패. fileName={}", file != null ? file.getOriginalFilename() : null, e);
            throw new IllegalStateException("GCS 파일 업로드에 실패했습니다.", e);
        }
    }

    private String extractExtension(String fileName) {
        if (fileName == null || !fileName.contains(".")) {
            return "";
        }
        return fileName.substring(fileName.lastIndexOf('.') + 1).toLowerCase();
    }

    private String resolveContentType(String extension) {
        return switch (extension) {
            case "wav" -> "audio/wav";
            case "mp3" -> "audio/mpeg";
            case "m4a" -> "audio/mp4";
            case "flac" -> "audio/flac";
            case "ogg" -> "audio/ogg";
            default -> "application/octet-stream";
        };
    }

    private GoogleCredentials loadCredentials() throws IOException {
        if (googleCredentialsFile != null && googleCredentialsFile.exists()) {
            try (InputStream in = googleCredentialsFile.getInputStream()) {
                return ServiceAccountCredentials.fromStream(in)
                        .createScoped("https://www.googleapis.com/auth/cloud-platform");
            }
        }
        return GoogleCredentials.getApplicationDefault()
                .createScoped("https://www.googleapis.com/auth/cloud-platform");
    }
}
