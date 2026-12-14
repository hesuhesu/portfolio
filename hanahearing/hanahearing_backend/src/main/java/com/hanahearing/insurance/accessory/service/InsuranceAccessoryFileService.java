package com.hanahearing.insurance.accessory.service;

import com.hanahearing.domain.InsuranceAccessoryFile;
import com.hanahearing.domain.enums.InsuranceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.insurance.accessory.mapper.InsuranceAccessoryMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceAccessoryFileService {

    private final InsuranceAccessoryMapper insuranceAccessoryMapper;

    /**
     * 보험 파일 업로드
     */
    @Transactional
    public InsuranceAccessoryFile uploadFile(Long insuranceDocumentId, InsuranceFileType fileType,
        MultipartFile file, com.hanahearing.domain.User user) {
        List<InsuranceAccessoryFile> uploadedFiles = uploadFiles(insuranceDocumentId, fileType,
            List.of(file), user);
        return uploadedFiles.get(0);
    }

    /**
     * 보험 파일 다건 업로드
     */
    @Transactional
    public List<InsuranceAccessoryFile> uploadFiles(Long insuranceDocumentId,
        InsuranceFileType fileType,
        List<MultipartFile> files, com.hanahearing.domain.User user) {
        if (files == null || files.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }

        List<InsuranceAccessoryFile> uploadedFiles = new ArrayList<>();
        for (MultipartFile file : files) {
            log.info("파일 업로드 시작 - insuranceDocumentId: {}, fileType: {}, fileName: {}",
                insuranceDocumentId, fileType, file.getOriginalFilename());

            validateFileType(fileType, file);
            saveFileToStorage(insuranceDocumentId, fileType, file);

            List<InsuranceAccessoryFile> currentFiles =
                insuranceAccessoryMapper.findFilesByTypeAndDocumentId(insuranceDocumentId, fileType);
            if (currentFiles.isEmpty()) {
                throw new CommonException(ExceptionCode.SAVE_FILE_FAILED);
            }
            uploadedFiles.add(currentFiles.get(0));
        }

        return uploadedFiles;
    }

    /**
     * 보험 파일 교체
     */
    @Transactional
    public InsuranceAccessoryFile replaceFile(Long insuranceDocumentId, InsuranceFileType fileType,
        MultipartFile file, com.hanahearing.domain.User user) {
        List<InsuranceAccessoryFile> replacedFiles = replaceFiles(insuranceDocumentId, fileType,
            List.of(file), user);
        return replacedFiles.get(0);
    }

    /**
     * 보험 파일 다건 교체 (fileType 전체 교체)
     */
    @Transactional
    public List<InsuranceAccessoryFile> replaceFiles(Long insuranceDocumentId,
        InsuranceFileType fileType, List<MultipartFile> files, com.hanahearing.domain.User user) {
        log.info("파일 교체 시작 - insuranceDocumentId: {}, fileType: {}, fileCount: {}",
            insuranceDocumentId, fileType, files != null ? files.size() : 0);

        if (files == null || files.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }

        List<InsuranceAccessoryFile> existingFiles =
            insuranceAccessoryMapper.findFilesByTypeAndDocumentId(insuranceDocumentId, fileType);

        for (InsuranceAccessoryFile existingFile : existingFiles) {
            try {
                CommonFileManager.deleteFile(existingFile.getFileKey(),
                    existingFile.getFileOrgName(),
                    CommonFileManager.getFileUrl("insurance_accessory", insuranceDocumentId));
            } catch (Exception e) {
                log.warn("기존 파일 삭제 실패 - fileKey: {}, error: {}", existingFile.getFileKey(),
                    e.getMessage());
            }
        }
        insuranceAccessoryMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId, fileType);

        List<InsuranceAccessoryFile> replacedFiles = uploadFiles(insuranceDocumentId, fileType, files, user);
        log.info("파일 교체 완료 - insuranceDocumentId: {}, fileType: {}, replacedCount: {}",
            insuranceDocumentId, fileType, replacedFiles.size());
        return replacedFiles;
    }

    /**
     * 파일 내용 검증
     */
    void validateFileType(InsuranceFileType fileType, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }

        if (file.getOriginalFilename() == null || file.getOriginalFilename().trim().isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }

        log.debug("파일 검증 완료 - fileType: {}, size: {} bytes", fileType, file.getSize());
    }

    /**
     * 파일을 스토리지에 저장하고 DB에 메타데이터 저장
     */
    void saveFileToStorage(Long insuranceDocumentId, InsuranceFileType fileType,
        MultipartFile file) {
        try {
            // 1. 파일 키 생성
            String fileKey = UUID.randomUUID().toString();

            // 2. 파일 URL 생성
            String fileUrl = CommonFileManager.getFileUrl("insurance_accessory",
                insuranceDocumentId);

            // 3. 물리적 파일 저장
            CommonFileManager.saveFile(fileKey, file, fileUrl);

            // 4. 데이터베이스에 파일 메타데이터 저장
            InsuranceAccessoryFile fileEntity = new InsuranceAccessoryFile();
            fileEntity.setInsuranceDocumentId(insuranceDocumentId);
            fileEntity.setFileType(fileType);
            fileEntity.setFileKey(fileKey);
            fileEntity.setFileUrl(fileUrl);
            fileEntity.setFileOrgName(file.getOriginalFilename());

            insuranceAccessoryMapper.insertFile(fileEntity);

            log.info("파일 저장 완료 - fileKey: {}, fileType: {}", fileKey, fileType);

        } catch (Exception e) {
            log.error("파일 저장 중 오류 발생 - insuranceDocumentId: {}, fileType: {}, error: {}",
                insuranceDocumentId, fileType, e.getMessage(), e);
            throw new CommonException(ExceptionCode.SAVE_FILE_FAILED);
        }
    }
}
