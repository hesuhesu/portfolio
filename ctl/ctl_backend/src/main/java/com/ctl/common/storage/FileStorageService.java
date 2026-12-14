package com.ctl.common.storage;

import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.exception.enums.ExceptionEnum;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
@RequiredArgsConstructor
public class FileStorageService {

    @Value("${file.uploadPath}")
    private String uploadPath;

    @Value("${file.connectPath}")
    private String connectPath;

    /**
     * uploaderMemberId 필수.
     * 저장 경로: {uploadPath}/[{subFolder}/]{uploaderMemberId}/{identifyKey}_{originalFilename}
     */
    public StoredFile store(MultipartFile file, String identifyKey, String subFolder, Long uploaderMemberId) {
        if (file == null || file.isEmpty()) {
            throw new CommonExceptions(ExceptionEnum.BLANK_FILE);
        }

        String originalFilename = file.getOriginalFilename();
        if (originalFilename == null || originalFilename.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.INVALID_FORMAT, " [파일명]");
        }

        try {
            return storeBytes(file.getBytes(), originalFilename, identifyKey, subFolder, uploaderMemberId);
        } catch (IOException e) {
            throw new CommonExceptions(ExceptionEnum.STORAGE_WRITE_FAILED);
        }
    }

    /**
     * 생성 파일(엑셀 등) byte[] 저장.
     * 저장 경로: {uploadPath}/[{subFolder}/]{uploaderMemberId}/{identifyKey}_{originalFilename}
     */
    public StoredFile storeBytes(
            byte[] content,
            String originalFilename,
            String identifyKey,
            String subFolder,
            Long uploaderMemberId
    ) {
        if (content == null || content.length == 0) {
            throw new CommonExceptions(ExceptionEnum.BLANK_FILE);
        }
        if (originalFilename == null || originalFilename.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.INVALID_FORMAT, " [파일명]");
        }

        String memberSegment = normalizeMemberId(uploaderMemberId);
        String savedFileName = identifyKey + "_" + sanitizeFileName(originalFilename);
        String normalizedSubFolder = normalizeSubFolder(subFolder);

        try {
            Path directory = resolveStorageDirectory(normalizedSubFolder, memberSegment);
            Files.createDirectories(directory);

            Path targetPath = directory.resolve(savedFileName);
            Files.write(targetPath, content);

            String relativePath = buildRelativePath(normalizedSubFolder, memberSegment, savedFileName);
            return new StoredFile(originalFilename, savedFileName, buildPublicUrl(relativePath), targetPath);
        } catch (IOException e) {
            throw new CommonExceptions(ExceptionEnum.STORAGE_WRITE_FAILED);
        }
    }

    /**
     * 지정 상대 경로에 byte[] 저장.
     * 저장 경로: {uploadPath}/{relativeDir}/{savedFileName}
     * 예: 12/34/56/{uuid}.xlsx
     */
    public StoredFile storeBytesAtRelativeDir(
            byte[] content,
            String originalFilename,
            String relativeDir,
            String savedFileName
    ) {
        if (content == null || content.length == 0) {
            throw new CommonExceptions(ExceptionEnum.BLANK_FILE);
        }
        if (originalFilename == null || originalFilename.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.INVALID_FORMAT, " [파일명]");
        }
        if (savedFileName == null || savedFileName.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.INVALID_FORMAT, " [저장 파일명]");
        }

        String normalizedRelativeDir = normalizeRelativeDir(relativeDir);
        String sanitizedSavedFileName = sanitizeFileName(savedFileName);

        try {
            Path directory = Paths.get(uploadPath, normalizedRelativeDir.split("/"));
            Files.createDirectories(directory);

            Path targetPath = directory.resolve(sanitizedSavedFileName);
            Files.write(targetPath, content);

            String relativePath = normalizedRelativeDir + "/" + sanitizedSavedFileName;
            return new StoredFile(originalFilename, sanitizedSavedFileName, buildPublicUrl(relativePath), targetPath);
        } catch (IOException e) {
            throw new CommonExceptions(ExceptionEnum.STORAGE_WRITE_FAILED);
        }
    }

    private String buildPublicUrl(String relativePath) {
        String urlPrefix = connectPath.replace("/**", "").replace("**", "");
        if (!urlPrefix.endsWith("/")) {
            urlPrefix += "/";
        }
        return urlPrefix + relativePath;
    }

    private String normalizeSubFolder(String subFolder) {
        if (subFolder == null || subFolder.isBlank()) {
            return null;
        }
        String normalized = subFolder.trim().toLowerCase().replace("\\", "/");
        if (normalized.contains("..") || normalized.contains("/")) {
            throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER, " [저장 폴더]");
        }
        return normalized;
    }

    private String normalizeRelativeDir(String relativeDir) {
        if (relativeDir == null || relativeDir.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER, " [저장 경로]");
        }
        String normalized = relativeDir.trim().replace("\\", "/");
        while (normalized.startsWith("/")) {
            normalized = normalized.substring(1);
        }
        while (normalized.endsWith("/")) {
            normalized = normalized.substring(0, normalized.length() - 1);
        }
        if (normalized.isBlank() || normalized.contains("..")) {
            throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER, " [저장 경로]");
        }
        for (String segment : normalized.split("/")) {
            if (segment.isBlank()) {
                throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER, " [저장 경로]");
            }
        }
        return normalized;
    }

    private String normalizeMemberId(Long uploaderMemberId) {
        if (uploaderMemberId == null || uploaderMemberId <= 0) {
            throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER, " [업로더 memberId]");
        }
        return String.valueOf(uploaderMemberId);
    }

    private Path resolveStorageDirectory(String normalizedSubFolder, String memberSegment) {
        if (normalizedSubFolder == null) {
            return Paths.get(uploadPath, memberSegment);
        }
        return Paths.get(uploadPath, normalizedSubFolder, memberSegment);
    }

    private String buildRelativePath(String normalizedSubFolder, String memberSegment, String savedFileName) {
        if (normalizedSubFolder == null) {
            return memberSegment + "/" + savedFileName;
        }
        return normalizedSubFolder + "/" + memberSegment + "/" + savedFileName;
    }

    public StoredFile duplicateToFolder(
            StoredFile source,
            String subFolder,
            String identifyKey,
            Long uploaderMemberId
    ) {
        if (source == null || source.getStoredPath() == null) {
            throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER);
        }

        String normalizedSubFolder = normalizeSubFolder(subFolder);
        if (normalizedSubFolder == null) {
            throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER, " [저장 폴더]");
        }

        String memberSegment = normalizeMemberId(uploaderMemberId);
        String savedFileName = identifyKey + "_" + sanitizeFileName(source.getOriginalFileName());

        try {
            Path directory = resolveStorageDirectory(normalizedSubFolder, memberSegment);
            Files.createDirectories(directory);

            Path targetPath = directory.resolve(savedFileName);
            Files.copy(source.getStoredPath(), targetPath, java.nio.file.StandardCopyOption.REPLACE_EXISTING);

            String relativePath = buildRelativePath(normalizedSubFolder, memberSegment, savedFileName);
            return new StoredFile(source.getOriginalFileName(), savedFileName, buildPublicUrl(relativePath), targetPath);
        } catch (IOException e) {
            throw new CommonExceptions(ExceptionEnum.STORAGE_WRITE_FAILED);
        }
    }

    public Path resolveStoredPath(String identifyKey, String originalFileName) {
        if (identifyKey == null || identifyKey.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.INVALID_PARAMETER);
        }
        if (originalFileName == null || originalFileName.isBlank()) {
            throw new CommonExceptions(ExceptionEnum.INVALID_FORMAT, " [파일명]");
        }

        String savedFileName = identifyKey + "_" + sanitizeFileName(originalFileName);
        Path path = Paths.get(uploadPath).resolve(savedFileName);
        if (!Files.exists(path)) {
            throw new CommonExceptions(ExceptionEnum.DATA_NOT_FOUND);
        }
        return path;
    }

    /**
     * file_url 기준 디스크 파일 삭제. 파일이 없으면 false.
     */
    public boolean deleteByFileUrl(String fileUrl) {
        String relativePath = extractRelativePath(fileUrl);
        if (relativePath == null || relativePath.isBlank()) {
            return false;
        }

        try {
            Path path = Paths.get(uploadPath).resolve(relativePath);
            if (Files.deleteIfExists(path)) {
                return true;
            }

            Path legacyPath = Paths.get(uploadPath).resolve(Paths.get(relativePath).getFileName());
            return Files.deleteIfExists(legacyPath);
        } catch (IOException e) {
            return false;
        }
    }

    private String extractRelativePath(String fileUrl) {
        if (fileUrl == null || fileUrl.isBlank()) {
            return null;
        }

        String urlPrefix = connectPath.replace("/**", "").replace("**", "");
        if (!urlPrefix.endsWith("/")) {
            urlPrefix += "/";
        }
        if (fileUrl.startsWith(urlPrefix)) {
            return fileUrl.substring(urlPrefix.length());
        }

        int lastSlash = fileUrl.lastIndexOf('/');
        return lastSlash >= 0 ? fileUrl.substring(lastSlash + 1) : fileUrl;
    }

    private String sanitizeFileName(String originalFilename) {
        return originalFilename.replaceAll("[\\\\/:*?\"<>|]", "_");
    }

    @Getter
    @RequiredArgsConstructor
    public static class StoredFile {
        private final String originalFileName;
        private final String savedFileName;
        private final String fileUrl;
        private final Path storedPath;
    }
}
