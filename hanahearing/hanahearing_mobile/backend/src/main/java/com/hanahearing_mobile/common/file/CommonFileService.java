package com.hanahearing_mobile.common.file;

import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.nio.file.Paths;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

/** 파일 서빙 서비스 — {domain}_file 테이블에서 메타 조회 후 파일 반환 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CommonFileService {

    @Value("${file.uploadPath}")
    private String mobileUploadPath;

    /** PC 플랫폼(hanahearing_backend)과 동일 디스크 — insurance_* 첨부 전용 */
    @Value("${file.platformUploadPath:${file.uploadPath}}")
    private String platformUploadPath;

    private final CommonFileMapper commonFileMapper;

    public ResponseEntity<Resource> serveFile(String domain, String key) throws Exception {
        CommonFiles commonFiles = commonFileMapper.getCommonFiles(domain + "_file", key);
        if (commonFiles == null) {
            return ResponseEntity.notFound().build();
        }

        String baseUploadPath = resolveUploadPath(domain);
        String newFilePath = baseUploadPath + commonFiles.getFileUrl()
                + key + "." + CommonFileManager.getFileExtension(commonFiles.getFileOrgName());
        Path filePath = Paths.get(newFilePath);
        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            log.warn("파일을 찾을 수 없음: domain={}, key={}, path={}", domain, key, newFilePath);
            return ResponseEntity.notFound().build();
        }

        ContentDisposition contentDisposition = ContentDisposition.builder("inline")
                .filename(commonFiles.getFileOrgName(), StandardCharsets.UTF_8)
                .build();

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(determineContentType(commonFiles.getFileOrgName())))
                .header(HttpHeaders.CONTENT_DISPOSITION, contentDisposition.toString())
                .body(resource);
    }

    /** insurance_* 는 메인 플랫폼 업로드 경로, mo_ema 등은 모바일 전용 경로 */
    private String resolveUploadPath(String domain) {
        if (domain != null && domain.startsWith("insurance_")) {
            return platformUploadPath;
        }
        return mobileUploadPath;
    }

    private String determineContentType(String filename) {
        String extension = "";
        int i = filename.lastIndexOf('.');
        if (i > 0) {
            extension = filename.substring(i + 1).toLowerCase();
        }

        return switch (extension) {
            case "m4a", "mp3", "wav", "aac", "ogg", "flac", "webm" -> "audio/" + extension;
            case "mp4", "mpeg" -> "video/mp4";
            case "jpg", "jpeg" -> "image/jpeg";
            case "png" -> "image/png";
            case "pdf" -> "application/pdf";
            default -> "application/octet-stream";
        };
    }
}
