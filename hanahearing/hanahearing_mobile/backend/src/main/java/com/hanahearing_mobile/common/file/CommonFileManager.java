package com.hanahearing_mobile.common.file;

import com.hanahearing_mobile.common.exception.CommonException;
import com.hanahearing_mobile.common.exception.enums.CommonExceptionCode;
import jakarta.annotation.PostConstruct;
import java.io.File;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

/** 파일 저장/삭제 유틸리티 — main backend CommonFileManager와 동일 패턴 */
@Component
@Slf4j
public class CommonFileManager {

    private static final DateTimeFormatter YYYYMMDD = DateTimeFormatter.ofPattern("yyyyMMdd");

    private static String UPLOAD_PATH;

    @Value("${file.uploadPath}")
    private String uploadPath;

    @PostConstruct
    public void init() {
        UPLOAD_PATH = uploadPath;
    }

    /**
     * 파일 저장 — key.{extension} 형식으로 저장
     */
    public static void saveFile(String key, MultipartFile multipartFile, String filePath) {
        String originFileName = multipartFile.getOriginalFilename();
        String newFileName = key + "." + getFileExtension(originFileName);
        String dirPath = UPLOAD_PATH + filePath;

        File destinationDir = new File(dirPath);
        File destinationFile = new File(dirPath, newFileName);

        try {
            if (!destinationDir.exists()) {
                boolean dirsCreated = destinationDir.mkdirs();
                if (!dirsCreated) {
                    throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
                }
            }
            multipartFile.transferTo(destinationFile);
        } catch (Exception e) {
            log.error("파일 저장 실패: dirPath={}, fileName={}", dirPath, newFileName, e);
            throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
        }
    }

    /**
     * 파일 삭제
     */
    public static void deleteFile(String key, String originFileName, String filePath) {
        if ("".equals(filePath) || filePath == null) {
            log.error("filePath is empty");
            return;
        }
        String dirPath = UPLOAD_PATH + filePath;
        String uploadFilePath = dirPath + key + "." + getFileExtension(originFileName);
        File file = new File(uploadFilePath);
        if (file.exists()) {
            if (!file.delete()) {
                log.warn("파일 삭제 실패: {}", uploadFilePath);
            }
        } else {
            log.warn("삭제 대상 파일이 존재하지 않음: {}", uploadFilePath);
        }
    }

    /**
     * 파일 확장자 추출
     */
    public static String getFileExtension(String originFileName) {
        if (originFileName == null || originFileName.isEmpty()) {
            throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
        }
        int dotIndex = originFileName.lastIndexOf(".");
        if (dotIndex == -1) {
            throw new CommonException(CommonExceptionCode.INTERNAL_SERVER_ERROR);
        }
        return originFileName.substring(dotIndex + 1);
    }

    /**
     * 파일 URL 경로 생성 — /{domain}/{id}/{yyyyMMdd}/
     */
    public static String getFileUrl(String domain, Object id) {
        return "/" + domain + "/" + String.valueOf(id) + "/" + LocalDate.now().format(YYYYMMDD) + "/";
    }
}
