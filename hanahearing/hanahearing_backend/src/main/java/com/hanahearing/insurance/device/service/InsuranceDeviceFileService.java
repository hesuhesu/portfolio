package com.hanahearing.insurance.device.service;

import com.hanahearing.domain.InsuranceDeviceFile;
import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.filemanagement.manager.CommonFileManager;
import com.hanahearing.insurance.device.mapper.InsuranceDeviceMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class InsuranceDeviceFileService {

    private final InsuranceDeviceMapper insuranceDeviceMapper;

    /** 동일 문서·타입으로 N건 업로드 허용(청구서·위임장·서명 등은 제외) */
    private static final Set<InsuranceDeviceFileType> MULTI_UPLOAD_FILE_TYPES = EnumSet.of(
        InsuranceDeviceFileType.HEARING_TEST,
        InsuranceDeviceFileType.FITTING_REPORT,
        InsuranceDeviceFileType.PAYMENT_RECEIPT,
        InsuranceDeviceFileType.TAX_INVOICE,
        InsuranceDeviceFileType.IDENTIFICATION,
        InsuranceDeviceFileType.OTHER_DOCUMENTS);

    /**
     * 보험 파일 업로드
     */
    @Transactional
    public InsuranceDeviceFile uploadFile(Long insuranceDocumentId, InsuranceDeviceFileType fileType,
        MultipartFile file, com.hanahearing.domain.User user) {
        log.info("파일 업로드 시작 - insuranceDocumentId: {}, fileType: {}, fileName: {}",
            insuranceDocumentId, fileType, file.getOriginalFilename());

        // 다건 비허용 타입만 동일 타입 1건 제한
        if (!MULTI_UPLOAD_FILE_TYPES.contains(fileType)) {
            InsuranceDeviceFile existingFile = insuranceDeviceMapper.findFileByTypeAndDocumentId(
                insuranceDocumentId, fileType);
            if (existingFile != null) {
                throw new CommonException(ExceptionCode.DUPLICATE_DATA);
            }
        }

        validateFileType(fileType, file);
        InsuranceDeviceFile saved = saveFileToStorage(insuranceDocumentId, fileType, file);

        log.info("파일 업로드 완료 - fileKey: {}, fileName: {}", saved.getFileKey(),
            saved.getFileOrgName());
        return saved;
    }

    /**
     * 보험 파일 다건 업로드
     */
    @Transactional
    public List<InsuranceDeviceFile> uploadFiles(Long insuranceDocumentId,
        InsuranceDeviceFileType fileType,
        List<MultipartFile> files, com.hanahearing.domain.User user) {
        if (files == null || files.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }
        List<InsuranceDeviceFile> uploaded = new ArrayList<>();
        for (MultipartFile file : files) {
            uploaded.add(uploadFile(insuranceDocumentId, fileType, file, user));
        }
        return uploaded;
    }

    /**
     * 보험 파일 교체
     */
    @Transactional
    public InsuranceDeviceFile replaceFile(Long insuranceDocumentId, InsuranceDeviceFileType fileType,
        MultipartFile file, com.hanahearing.domain.User user) {
        log.info("파일 교체 시작 - insuranceDocumentId: {}, fileType: {}, fileName: {}",
            insuranceDocumentId, fileType, file.getOriginalFilename());

        List<InsuranceDeviceFile> existingFiles =
            insuranceDeviceMapper.findFilesByTypeAndDocumentId(insuranceDocumentId, fileType);

        for (InsuranceDeviceFile existingFile : existingFiles) {
            try {
                CommonFileManager.deleteFile(existingFile.getFileKey(),
                    existingFile.getFileOrgName(),
                    CommonFileManager.getFileUrl("insurance_device", insuranceDocumentId));
            } catch (Exception e) {
                log.warn("기존 파일 삭제 실패 - fileKey: {}, error: {}", existingFile.getFileKey(),
                    e.getMessage());
            }
        }

        if (!existingFiles.isEmpty()) {
            insuranceDeviceMapper.deleteFileByTypeAndDocumentId(insuranceDocumentId, fileType);
        }

        validateFileType(fileType, file);
        InsuranceDeviceFile replacedFile = saveFileToStorage(insuranceDocumentId, fileType, file);

        log.info("파일 교체 완료 - fileKey: {}, fileName: {}", replacedFile.getFileKey(),
            replacedFile.getFileOrgName());
        return replacedFile;
    }

    /**
     * 파일 내용 검증
     */
    void validateFileType(InsuranceDeviceFileType fileType, MultipartFile file) {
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
    InsuranceDeviceFile saveFileToStorage(Long insuranceDocumentId, InsuranceDeviceFileType fileType,
        MultipartFile file) {
        try {
            String fileKey = UUID.randomUUID().toString();
            String fileUrl = CommonFileManager.getFileUrl("insurance_device",
                insuranceDocumentId);

            CommonFileManager.saveFile(fileKey, file, fileUrl);

            InsuranceDeviceFile fileEntity = new InsuranceDeviceFile();
            fileEntity.setInsuranceDocumentId(insuranceDocumentId);
            fileEntity.setFileType(fileType);
            fileEntity.setFileKey(fileKey);
            fileEntity.setFileUrl(fileUrl);
            fileEntity.setFileOrgName(file.getOriginalFilename());

            insuranceDeviceMapper.insertFile(fileEntity);

            log.info("파일 저장 완료 - fileKey: {}, fileType: {}", fileKey, fileType);
            return fileEntity;

        } catch (Exception e) {
            log.error("파일 저장 중 오류 발생 - insuranceDocumentId: {}, fileType: {}, error: {}",
                insuranceDocumentId, fileType, e.getMessage(), e);
            throw new CommonException(ExceptionCode.SAVE_FILE_FAILED);
        }
    }
}
