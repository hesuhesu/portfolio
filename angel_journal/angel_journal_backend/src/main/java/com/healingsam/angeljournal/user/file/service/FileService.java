package com.healingsam.angeljournal.user.file.service;

import java.io.IOException;
import java.io.InputStream;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.healingsam.angeljournal.common.utils.FileUtils;
import com.healingsam.angeljournal.owner.adminsettings.banner.mapper.BannerMapper;
import com.healingsam.angeljournal.user.domain.Adminsettings;
import com.healingsam.angeljournal.user.exception.CommonException;
import com.healingsam.angeljournal.user.exception.enums.ExceptionCode;
import com.healingsam.angeljournal.user.file.dto.req.File;
import com.healingsam.angeljournal.user.file.dto.req.FileModifyReq;
import com.healingsam.angeljournal.user.file.dto.req.FileReq;
import com.healingsam.angeljournal.user.file.dto.req.FileSaveReq;
import com.healingsam.angeljournal.user.file.dto.req.SavePrepareInfo;
import com.healingsam.angeljournal.user.file.dto.res.FileRes;
import com.healingsam.angeljournal.user.file.enums.FileDomain;
import com.healingsam.angeljournal.user.file.enums.FileType;
import com.healingsam.angeljournal.user.file.enums.FileTemplate;
import com.healingsam.angeljournal.user.file.mapper.FileMapper;

import java.util.Objects;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Service
@RequiredArgsConstructor
@Slf4j
public class FileService {

    private final FileMapper fileMapper;
    private final FileUtils fileUtils;
    private final BannerMapper bannerMapper;

    // 파일 목록 조회
    public List<FileRes> fileList(FileReq request) {

        FileDomain fileDomain = request.getFileDomain();

        List<FileRes> response = fileMapper.selectFileList(fileDomain.getTable(),
            fileDomain.getParentColumn(), request.getFileType(), request.getParentDomainOid());

        // 파일 로드
        if (!response.isEmpty()) {
            // 디스크에 존재하지 않는 파일은 스킵하고 계속 진행
            for (FileRes res : response) {
                try {
                    String file = fileUtils.loadImageFileAsBase64(res.getPath(), res.getName());
                    res.setFile(file);

                    // 파일 크기 설정 (실제 파일의 바이트 크기)
                    long fileSize = fileUtils.getFileSize(res.getPath(), res.getName());
                    res.setFileSize(fileSize);

                } catch (CommonException e) {
                    // 파일이 디스크에 존재하지 않는 경우 로그 기록 후 스킵
                    log.warn("파일 로드 실패 - 파일 스킵. oid: {}, path: {}, name: {}, errorCode: {}, message: {}",
                        res.getOid(), res.getPath(), res.getName(), e.getCode(), e.getMessage());

                    // 로드 실패한 파일 제거 대상으로 표시
                    res.setFile(null);
                }
            }

            // 로드 실패한 파일들을 응답 목록에서 제거
            response.removeIf(res -> res.getFile() == null);
        }

        return response;
    }

    /** community_file 등 부모 기준 행 개수 (슬롯 계산용, fileList()와 달리 DB 기준) */
    public int countFilesByParent(FileDomain domain, int parentDomainOid, FileType fileType) {
        return fileMapper.countByParentAndType(
                domain.getTable(), domain.getParentColumn(), parentDomainOid, fileType);
    }

    /**
     * 첨부 삭제: 해당 파일이 부모 OID에 속할 때만 삭제 (오조작 방지)
     */
    @Transactional
    public void removeFileIfBelongsToParent(FileDomain domain, int parentDomainOid, int fileOid) {
        Optional<File> optionalFile =
                fileMapper.selectByOid(domain.getTable(), domain.getParentColumn(), fileOid);
        if (optionalFile.isEmpty()) {
            return;
        }
        if (!Objects.equals(optionalFile.get().getParentDomainOid(), parentDomainOid)) {
            log.warn("첨부 삭제 생략 — 게시글과 파일 소속 불일치 fileOid: {}, expectedParent: {}",
                    fileOid, parentDomainOid);
            return;
        }
        removeFile(domain, fileOid);
    }

    // 파일 다운
    public ResponseEntity<byte[]> downloadFile(int oid, FileDomain fileDomain) {

        String path = "";
        String fileName = "";
        String downloadDisplayName;

        // 메인 배너의 경우
        if (fileDomain == FileDomain.BANNER) {
            String attrName = oid == 2 ? "banner1_fname"
                : oid == 3 ? "banner2_1_fname" : oid == 4 ? "banner2_2_fname" : null;

            if (attrName == null) {
                throw new CommonException(ExceptionCode.BANNER_NOT_FOUND);
            }

            Adminsettings adminsettings = bannerMapper.selectMainBannerData(attrName)
                .orElseThrow(() -> new
                    CommonException(ExceptionCode.BANNER_NOT_FOUND));

            fileName = adminsettings.getAttrValue();
            downloadDisplayName = fileName;
        } else {
            File foundFile = fileMapper.selectByOid(fileDomain.getTable(),
                    fileDomain.getParentColumn(),
                    oid)
                .orElseThrow(() -> new CommonException(ExceptionCode.FILE_NOT_FOUND));

            path = foundFile.getPath();
            fileName = foundFile.getName();
            downloadDisplayName = Optional.ofNullable(foundFile.getOriginName())
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .orElse(fileName);
        }

        Resource resource = fileUtils.loadFile(path, fileName);

        // 바이트 배열로 읽기
        byte[] imageBytes;
        try (InputStream inputStream = resource.getInputStream()) {
            imageBytes = inputStream.readAllBytes();
        } catch (IOException e) {
            throw new CommonException(ExceptionCode.FILE_LOAD_ERROR);
        }

        // MIME 타입 추정
        String contentType = null;
        try {
            contentType = Files.probeContentType(resource.getFile().toPath());
        } catch (IOException e) {
            throw new CommonException(ExceptionCode.FILE_LOAD_ERROR);
        }
        if (contentType == null) {
            contentType = "application/octet-stream";
        }

        String encodedFileName = URLEncoder.encode(downloadDisplayName, StandardCharsets.UTF_8)
            .replaceAll("\\+", "%20");

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(contentType))
            .header(HttpHeaders.CONTENT_DISPOSITION,
                "attachment; filename*=UTF-8''" + encodedFileName)
//            .contentType(
//                fileName.endsWith(".pdf") ? MediaType.APPLICATION_PDF : MediaType.TEXT_PLAIN)
            .body(imageBytes);
    }

    // 파일 등록
    @Transactional
    public <T extends MultipartFile> void saveFile(FileSaveReq request, List<T> fileList) {

        FileDomain fileDomain = request.getFileDomain();

        // 부모 데이터 존재 여부 확인
        fileMapper.selectPrentDomain(fileDomain.getEng(), request.getParentDomainOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.FILE_PARENT_DATA_NOT_FOUND));

        List<SavePrepareInfo> savePrepareInfoList = new ArrayList<>();

        for (T file : fileList) {
            File target = new File(); // 저장할 파일 entity

            String basePath = fileDomain.getBasePath() + request.getParentDomainOid() + "/";
            String uuid = UUID.randomUUID().toString();
            String extension = fileUtils.getFileExtension(file.getOriginalFilename());

            target.setParentDomainOid(request.getParentDomainOid());
            target.setPath(basePath);
            target.setOriginName(file.getOriginalFilename());
            target.setName(uuid + "." + extension);
            target.setType(request.getFileType());

            log.info("파일 정보 저장 - parentDomainOid: {}, basePath: {}, 원본파일명: {}, ",
                target.getParentDomainOid(), basePath, file.getOriginalFilename());

            int result = fileMapper.insertFile(fileDomain.getTable(),
                fileDomain.getParentColumn(), target);

            if (result < 1) {
                log.error("파일 정보 저장 실패 - parentDomainOid: {}, 원본파일명: {}, ",
                    target.getParentDomainOid(), file.getOriginalFilename());
                throw new CommonException(ExceptionCode.FILE_UPLOAD_FAILED,
                    HttpStatus.INTERNAL_SERVER_ERROR);
            }

            savePrepareInfoList.add(
                SavePrepareInfo.builder().basePath(basePath).uuid(uuid).file(file).build());
        }

        fileUtils.uploadFile(savePrepareInfoList);
    }

    // 파일 수정
    @Transactional
    public void modifyFile(FileModifyReq request, MultipartFile multipartFile) {

        FileDomain fileDomain = request.getFileDomain();

        // 부모 데이터 존재 여부 확인
        fileMapper.selectPrentDomain(fileDomain.getEng(), request.getParentDomainOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.FILE_PARENT_DATA_NOT_FOUND));

        List<SavePrepareInfo> savePrepareInfoList = new ArrayList<>();

        File file = fileMapper.selectByOid(fileDomain.getTable(),
                fileDomain.getParentColumn(),
                request.getFileOid())
            .orElseThrow(() -> new CommonException(ExceptionCode.FILE_NOT_FOUND));

        String basePath = file.getPath();
        String fileName = file.getName();

        // 파일 삭제
        fileUtils.deleteFile(basePath, fileName);

        basePath = fileDomain.getBasePath() + request.getParentDomainOid() + "/";
        String uuid = UUID.randomUUID().toString();
        String extension = fileUtils.getFileExtension(multipartFile.getOriginalFilename());

        file.setParentDomainOid(request.getParentDomainOid());
        file.setPath(basePath);
        file.setOriginName(multipartFile.getOriginalFilename());
        file.setName(uuid + "." + extension);
        file.setType(request.getFileType());

        log.info("파일 데이터 수정 - parentDomainOid: {}, basePath: {}, 원본파일명: {}, ",
            file.getParentDomainOid(), basePath, multipartFile.getOriginalFilename());

        int result = fileMapper.updateFile(fileDomain.getTable(), request.getFileOid(), file);

        if (result < 1) {
            log.error("파일 데이터 수정 실패 - parentDomainOid: {}, 원본파일명: {}, ",
                file.getParentDomainOid(), multipartFile.getOriginalFilename());
            throw new CommonException(ExceptionCode.FILE_UPLOAD_FAILED,
                HttpStatus.INTERNAL_SERVER_ERROR);
        }

        savePrepareInfoList.add(
            SavePrepareInfo.builder().basePath(basePath).uuid(uuid).file(multipartFile).build());

        fileUtils.uploadFile(savePrepareInfoList);

    }

    // 파일 삭제
    @Transactional
    public void removeFile(FileDomain fileDomain, int oid) {

        Optional<File> optionalFile =
            fileMapper.selectByOid(
                fileDomain.getTable(),
                fileDomain.getParentColumn(),
                oid
            );

        // ✅ 파일 없음 = 정상
        if (optionalFile.isEmpty()) {
            return;
        }

        File file = optionalFile.get();

        // ✅ 삭제 건수 0 이상이면 정상
        int result = fileMapper.deleteByOid(
            fileDomain.getTable(),
            fileDomain.getParentColumn(),
            oid
        );

        if (result < 0) { // 사실상 발생 안 함, 방어용
            log.warn("파일 DB 삭제 이상 - domain: {}, oid: {}, result: {}",
                fileDomain, oid, result);
        }

        // ✅ 실제 파일 삭제는 실패해도 무시
        try {
            fileUtils.deleteFile(file.getPath(), file.getName());
        } catch (Exception e) {
            log.warn("실파일 삭제 실패 (무시됨) - path: {}, name: {}",
                file.getPath(), file.getName(), e);
        }
    }


    // 일괄 등록 양식 다운로드
    public byte[] downloadTemplate(FileTemplate template) {
        Resource excel = fileUtils.loadFile("/excelTemplate/", template.getFileName());

        return fileUtils.resourceToByteArray(excel);
    }
    
    public byte[] downloadCommon(FileTemplate template) {
        Resource pdf = fileUtils.loadFile("/common/", template.getFileName());

        return fileUtils.resourceToByteArray(pdf);
    }

}
