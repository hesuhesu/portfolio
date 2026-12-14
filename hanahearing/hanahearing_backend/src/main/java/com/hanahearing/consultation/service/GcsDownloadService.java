package com.hanahearing.consultation.service;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.auth.oauth2.ServiceAccountCredentials;
import com.google.cloud.storage.Blob;
import com.google.cloud.storage.Storage;
import com.google.cloud.storage.StorageOptions;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;

@Service
@RequiredArgsConstructor
public class GcsDownloadService {
    @Value("${google.cloud.project-id:}")
    private String projectId;

    @Value("${google.cloud.credentials-file:classpath:gcs2.json}")
    private Resource googleCredentialsFile;

    public DownloadedGcsFile downloadByGsPath(String gsPath) throws IOException {
        GcsPath parsed = parseGsPath(gsPath);
        GoogleCredentials credentials = loadCredentials();
        Storage storage = StorageOptions.newBuilder()
                .setCredentials(credentials)
                .setProjectId(projectId)
                .build()
                .getService();
        Blob blob = storage.get(parsed.bucket(), parsed.objectName());
        if (blob == null || !blob.exists()) {
            throw new IllegalStateException("GCS 파일이 존재하지 않습니다.");
        }

        byte[] bytes = blob.getContent();
        String contentType = blob.getContentType();
        String fileName = extractFileName(parsed.objectName());

        return new DownloadedGcsFile(
                fileName,
                contentType != null ? contentType : "application/octet-stream",
                bytes
        );
    }

    private GcsPath parseGsPath(String gsPath) {
        if (gsPath == null || !gsPath.startsWith("gs://")) {
            throw new IllegalArgumentException("올바른 gs 경로가 아닙니다.");
        }

        String withoutPrefix = gsPath.substring(5); // "gs://".length() == 5
        int firstSlash = withoutPrefix.indexOf('/');

        if (firstSlash < 0) {
            throw new IllegalArgumentException("gs 경로에 object path가 없습니다.");
        }

        String bucket = withoutPrefix.substring(0, firstSlash);
        String objectName = withoutPrefix.substring(firstSlash + 1);

        if (bucket.isBlank() || objectName.isBlank()) {
            throw new IllegalArgumentException("gs 경로 형식이 잘못되었습니다.");
        }

        return new GcsPath(bucket, objectName);
    }

    private String extractFileName(String objectName) {
        int idx = objectName.lastIndexOf('/');
        if (idx < 0) {
            return objectName;
        }
        return objectName.substring(idx + 1);
    }

    public record GcsPath(String bucket, String objectName) {
    }

    public record DownloadedGcsFile(
            String fileName,
            String contentType,
            byte[] bytes
    ) {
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
