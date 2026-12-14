package com.hanahearing.filemanagement.manager;

import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.SaveFileException;
import com.hanahearing.exception.enums.ExceptionCode;
import jakarta.annotation.PostConstruct;
import java.awt.Image;
import java.awt.image.BufferedImage;
import javax.imageio.ImageIO;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;

import static com.hanahearing.common.utils.DateUtils.getTodayAsYYYYMMDD;

@Component
@Slf4j
public class CommonFileManager {
    // NOTE : config 방식으로 개발 시 세부 경로를 하나하나 인식하지 못하며, 지정한 경로에 대해서만 인식 가능
    // NOTE : 또한 config는 스프링 애플리케이션이 시작하면서 의존성에 추가하기 때문에 동적인 경로 추가가 불가능
    // NOTE : 그에 따라 controller 방식으로 개발을 변경하는 과정에서 UPLOAD_PATH만 사용중

    private static String UPLOAD_PATH;

    @Value("${file.uploadPath}")
    private String uploadPath;

    private static String CONNECT_PATH;
    @Value("${file.connectPath}")
    private String connectPath;

    public static String getConnectPath() {
        return CONNECT_PATH;
    }

    @PostConstruct
    public void fileValueInit() {
        UPLOAD_PATH = uploadPath;
        CONNECT_PATH = connectPath;
    }

    public static void saveFile(String key, MultipartFile multipartFile, String filePath) {
        String originFileName = multipartFile.getOriginalFilename();
        String newFileName = key + "." + getFileExtension(originFileName); /// UUID + . + 원래 확장자
        String dirPath = UPLOAD_PATH + filePath;
        log.info("==> 파일 경로 dirPath : {}", dirPath);

        File destinationDir = new File(dirPath);
        File destinationFile = new File(dirPath, newFileName);

        try{
            if(!destinationDir.exists()){
                boolean dirsCreated = destinationDir.mkdirs();
                if(!dirsCreated){
                    throw new SaveFileException();
                }
            }
            multipartFile.transferTo(destinationFile);
        } catch (Exception e) {
            throw new SaveFileException();
        }

    }

    public static void deleteFile(String key, String originFileName, String filePath) {
        if("".equals(filePath) || filePath == null) {
            log.error("filePath : {} is empty", filePath);
            return;
        }
        String dirPath = UPLOAD_PATH + filePath;
        String uploadFilePath = dirPath + key + "." + getFileExtension(originFileName);
        File file = new File(uploadFilePath);
        if(file.exists()){
            try{
                if (!file.delete()) {
                    log.warn("파일 삭제 실패 (삭제 반환 false): {}", uploadFilePath);
                }
            } catch (Exception e) {
                log.warn("파일 삭제 중 예외 발생, 무시하고 진행: {}", uploadFilePath, e);
            }
        } else {
            log.warn("삭제 대상 파일이 존재하지 않음: {}", uploadFilePath);
        }
    }

    /**
     * 파일 바이트 읽기 (유저 서명 등 복사용)
     */
    public static byte[] readFileBytes(String key, String originFileName, String filePath) {
        if (filePath == null || filePath.isEmpty()) {
            throw new CommonException(ExceptionCode.FAILED_PARSING);
        }
        String dirPath = UPLOAD_PATH + filePath;
        String uploadFilePath = dirPath + key + "." + getFileExtension(originFileName);
        try {
            return Files.readAllBytes(new File(uploadFilePath).toPath());
        } catch (IOException e) {
            log.warn("파일 읽기 실패: {}", uploadFilePath, e);
            throw new RuntimeException("파일 읽기 실패", e);
        }
    }

    // 이미지 파일 로드
    public static Image getImageFile(String key, String originFileName, String filePath) {
        String dirPath = UPLOAD_PATH + filePath;
        String uploadFilePath = dirPath + key + "." + getFileExtension(originFileName);
        try {
            return ImageIO.read(new File(uploadFilePath));
        } catch (Exception e) {
            throw new RuntimeException("이미지 파일 로드 실패");
        }
    }

    // NOTE : 파일 확장자 추출 메소드
    public static String getFileExtension(String originFileName) {
        if (originFileName == null || originFileName.isEmpty()) {
            throw new CommonException(ExceptionCode.FAILED_PARSING);
        }

        int dotIndex = originFileName.lastIndexOf(".");
        if (dotIndex == -1) {
            throw new CommonException(ExceptionCode.FAILED_PARSING);
        }

        return originFileName.substring(dotIndex + 1); /// 확장자 부분 반환
    }

    public static String getFileUrl(String domain, Object id){
        return "/" + domain + "/" + String.valueOf(id) + "/" + getTodayAsYYYYMMDD() + "/";
    }
}
