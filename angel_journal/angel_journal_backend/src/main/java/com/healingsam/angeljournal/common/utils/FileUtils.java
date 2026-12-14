package com.healingsam.angeljournal.common.utils;

import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.file.dto.req.SavePrepareInfo;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.nio.file.*;
import java.nio.file.attribute.BasicFileAttributes;
import java.util.ArrayList;
import java.util.Base64;
import java.util.List;

@Component
@Slf4j
public class FileUtils {

    @Value("${file.resourcePath}")
    private String resourcePath;

    /**
     * 이미지 파일을 base64로 로드
     *
     * @param path     기본 경로 기준 추가 상대 경로
     * @param fileName 실제 파일 이름
     * @return base64 이미지
     */
    public String loadImageFileAsBase64(String path, String fileName) {

        if (path.startsWith("/")) {
            path = path.substring(1);
        }

        Path fullPath = Paths.get(resourcePath)
            .resolve(path)
            .resolve(fileName)
            .normalize();

        log.info("이미지 파일 base64 로드 시작. fullPath: {}", fullPath);

        try {
            // 🔥 경로 문제 진단 로그
            log.info("절대 경로: {}", fullPath.toAbsolutePath());
            log.info("파일 존재 여부: {}", Files.exists(fullPath));
            log.info("isReadable: {}", Files.isReadable(fullPath));

            if (!Files.exists(fullPath)) {
                log.error("❌ 파일이 존재하지 않습니다. fullPath={}", fullPath.toAbsolutePath());
            }

            byte[] fileBytes = Files.readAllBytes(fullPath);
            return Base64.getEncoder().encodeToString(fileBytes);

        } catch (Exception e) {
            log.error("❌ 이미지 파일 base64 로드 실패 - fullPath={}", fullPath.toAbsolutePath(), e);
            throw new CommonException(ExceptionCode.FAILED_LOAD_FILE);
        }
    }


    /**
     * 파일 크기 조회 (바이트)
     *
     * @param path     기본 경로 기준 추가 상대 경로
     * @param fileName 실제 파일 이름
     * @return 파일 크기 (바이트)
     */
    public long getFileSize(String path, String fileName) {

        Path fullPath = Paths.get(resourcePath, path, fileName);

        log.info("파일 크기 조회 시작. fullPath: {}", fullPath);

        try {
            long fileSize = Files.size(fullPath);

            log.info("파일 크기 조회 성공. fullPath: {}, size: {} bytes",
                fullPath, fileSize);

            return fileSize;

        } catch (Exception e) {
            log.error("파일 크기 조회 실패 - 파일 없음. fullPath: {}", fullPath);

            throw new CommonException(ExceptionCode.FAILED_LOAD_FILE);
        }
    }


    /**
     * 파일 로드
     *
     * @param path     기본 경로 기준 추가 상대 경로
     * @param fileName 저장된 파일 이름
     * @return 첨부파일
     */
    public Resource loadFile(String path, String fileName) {
        // 전체 경로 생성 (자동으로 OS에 맞게 슬래시 처리)
        Path fullPath = Paths.get(resourcePath, path, fileName);

        log.info("파일 로드 시작. fullPath: {}", fullPath);

        File file = fullPath.toFile();

        if (!file.exists()) {
            log.error("파일 로드 실패 - 파일 없음. fullPath: {}", fullPath);
            throw new CommonException(ExceptionCode.FILE_NOT_FOUND);
        }

        log.info("파일 로드 성공. fullPath: {}", fullPath);

        return new FileSystemResource(file);
    }

    @Transactional
    public void uploadFile(String basePath, MultipartFile file) {

        log.info("파일 업로드 시작. basePath: {}, fileName: {}", basePath, file.getOriginalFilename());

        // basePath는 항상 "/" 없이 들어온다고 가정
        String extension = getFileExtension(file.getOriginalFilename());

        // 경로 자동 정규화
        String dirPath = Paths.get(resourcePath, basePath).toString() + File.separator;
        String filePath = Paths.get(dirPath, file.getOriginalFilename()).toString();

        // 디렉토리 생성
        File dir = new File(dirPath);
        if (!dir.exists()) {
            dir.mkdirs();
            log.info("디렉토리 생성 → {}", dirPath);
        }

        try {
            File dest = new File(filePath);
            file.transferTo(dest);

            log.info("파일 업로드 완료 → {}", filePath);

        } catch (IOException e) {
            log.error("파일 업로드 실패 → {}", filePath, e);
            throw new CommonException(ExceptionCode.FILE_UPLOAD_FAILED);
        }
    }

    /**
     * 다중 파일 업로드
     *
     * @param fileList 파일 목록
     */
    @Transactional
    public void uploadFile(List<SavePrepareInfo> fileList) {

        List<File> savedFile = new ArrayList<>();

        log.info("다중 파일 업로드 시작");

        for (SavePrepareInfo info : fileList) {

            String basePath = info.getBasePath(); // 반드시 앞에 "/" 없이 들어온다고 가정
            MultipartFile file = info.getFile();
            String extension = getFileExtension(file.getOriginalFilename());

            // 경로 자동 정규화 (윈도우/리눅스 모두 정상)
            String dirPath = Paths.get(resourcePath, basePath).toString() + File.separator;
            String filePath = Paths.get(dirPath, info.getUuid() + "." + extension).toString();

            File dir = new File(dirPath);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            try {
                File dest = new File(filePath);
                file.transferTo(dest);

                savedFile.add(dest);

                log.info("파일 업로드 완료 → {}", filePath);

            } catch (IOException e) {
                log.error("파일 업로드 실패 → {}", filePath, e);

                // 롤백
                for (File f : savedFile) {
                    if (f.exists()) {
                        f.delete();
                        log.info("롤백 삭제 → {}", f.getAbsolutePath());
                    }
                }
                throw new CommonException(ExceptionCode.FILE_UPLOAD_FAILED);
            }
        }
    }

    /**
     * 파일 삭제
     *
     * @param path     기본 경로 기준 추가 상대 경로
     * @param fileName 실제 파일 이름
     */
    public void deleteFile(String path, String fileName) {

        Path fullPath = Paths.get(resourcePath, path, fileName);

        log.info("파일 삭제 시작. fullPath: {}", fullPath);

        try {
            File file = fullPath.toFile();

            if (file.exists()) {
                boolean deleted = file.delete();

                if (deleted) {
                    log.info("파일 삭제 완료. fullPath: {}", fullPath);
                } else {
                    log.error("파일 삭제 실패 → 삭제 불가. fullPath: {}", fullPath);
                }

            } else {
                log.error("파일 삭제 실패 → 파일 없음. fullPath: {}", fullPath);
            }

        } catch (Exception e) {
            log.error("파일 삭제 중 예외 발생. fullPath: {}", fullPath, e);
            throw new CommonException(ExceptionCode.DELETE_FILE_FAILED);
        }
    }


    // 디렉토리 삭제
    public void deleteDirectory(String path) {
        Path targetPath = Paths.get(URI.create(resourcePath + path));

        log.info("디렉토리 삭제 시작: {}", targetPath);

        File directory = targetPath.toFile();

        if (!directory.exists()) {
            log.warn("삭제 대상 디렉토리가 존재하지 않습니다: {}", targetPath);
            return;
        }

        if (!directory.isDirectory()) {
            log.error("삭제 대상이 디렉토리가 아닙니다: {}", targetPath);
            return;
        }

        try {
            Files.walkFileTree(targetPath, new SimpleFileVisitor<>() {

                @Override
                public FileVisitResult visitFile(Path file, BasicFileAttributes attrs)
                    throws IOException {
                    Files.delete(file);
                    log.info("파일 삭제: {}", file);
                    return FileVisitResult.CONTINUE;
                }

                @Override
                public FileVisitResult postVisitDirectory(Path dir, IOException exc)
                    throws IOException {
                    Files.delete(dir);
                    log.info("디렉토리 삭제: {}", dir);
                    return FileVisitResult.CONTINUE;
                }
            });
            log.info("디렉토리 삭제 완료: {}", targetPath);
        } catch (IOException e) {
            log.error("디렉토리 삭제 중 오류 발생: {}", e.getMessage(), e);
        }
    }

    /**
     * 특정 파일을 지정한 경로로 복사
     *
     * @param originPath     원본 경로 (resourcePath 기준 상대 경로)
     * @param originFileName 원본 파일명
     * @param targetPath     대상 경로 (resourcePath 기준 상대 경로)
     * @param targetFileName 대상 파일명
     */
    public void copyFile(String originPath, String originFileName,
        String targetPath, String targetFileName) {

        String originFilePath = resourcePath + originPath + originFileName;
        String targetFilePath = resourcePath + targetPath + targetFileName;

        log.info("파일 복사 시작. origin: {}, target: {}", originFilePath, targetFilePath);

        File originFile = Paths.get(URI.create(originFilePath)).toFile();
        File targetDir = Paths.get(URI.create(resourcePath + targetPath)).toFile();

        if (!originFile.exists()) {
            log.error("파일 복사 실패 - 원본 파일 없음: {}", originFile.getAbsolutePath());
            throw new CommonException(ExceptionCode.FILE_NOT_FOUND);
        }

        if (!targetDir.exists() && !targetDir.mkdirs()) {
            log.error("파일 복사 실패 - 대상 디렉토리 생성 실패: {}", targetDir.getAbsolutePath());
            throw new CommonException(ExceptionCode.FILE_COPY_FAILED);
        }

        try {
            Files.copy(originFile.toPath(),
                Paths.get(URI.create(targetFilePath)),
                StandardCopyOption.REPLACE_EXISTING);

            log.info("파일 복사 성공. origin: {}, target: {}", originFilePath, targetFilePath);

        } catch (IOException e) {
            log.error("파일 복사 실패. origin: {}, target: {}, error: {}",
                originFilePath, targetFilePath, e.getMessage(), e);
            throw new CommonException(ExceptionCode.FILE_COPY_FAILED);
        }
    }

    // NOTE : 파일 확장자 추출 메소드
    public String getFileExtension(String originFileName) {
        if (originFileName == null || originFileName.isEmpty()) {
            throw new CommonException(ExceptionCode.FAILED_PARSING);
        }

        int dotIndex = originFileName.lastIndexOf(".");
        if (dotIndex == -1) {
            throw new CommonException(ExceptionCode.FAILED_PARSING);
        }

        return originFileName.substring(dotIndex + 1); /// 확장자 부분 반환
    }

    public byte[] resourceToByteArray(Resource resource) {
        try (InputStream is = resource.getInputStream()) {
            ByteArrayOutputStream buffer = new ByteArrayOutputStream();
            byte[] data = new byte[8192];
            int nRead;
            while ((nRead = is.read(data, 0, data.length)) != -1) {
                buffer.write(data, 0, nRead);
            }
            return buffer.toByteArray();
        } catch (IOException e) {
            throw new CommonException(ExceptionCode.FILE_LOAD_ERROR);
        }
    }
}
