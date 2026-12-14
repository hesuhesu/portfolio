package com.straumann.banner.service;

import com.straumann.banner.dto.req.UpdateBannerReq;
import com.straumann.banner.dto.req.UploadBannerReq;
import com.straumann.banner.dto.res.GetBannerRes;
import com.straumann.banner.mapper.BannerMapper;
import com.straumann.common.exception.CommonExceptions;
import com.straumann.common.file.util.FileUtil;
import com.straumann.common.file.validator.FileValidator;
import com.straumann.user.auth.dto.res.LoginRes;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Set;
import java.util.UUID;

import static com.straumann.common.exception.enums.ExceptionEnum.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class BannerService {
    @Value("${file.uploadPath}")
    private String uploadPath;
    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
            ".png", ".jpg", ".jpeg"
    );
    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
            "image/png",
            "image/jpeg"
    );
    private final FileValidator fileValidator;
    private final BannerMapper bannerMapper;


    @Transactional
    public UploadBannerReq uploadBanner(LoginRes user, UploadBannerReq req, MultipartFile image) {
        if(bannerMapper.countBanner() >= 2) {
            log.warn("uploadBanner 오류 [배너는 최대 2개 까지만 등록 가능] - user : {}, req : {}", user.getUid(), req);
            throw new CommonExceptions(STATE_NOT_ALLOWED);
        }
        bannerMapper.insertBanner(req);
        saveBannerFile(user, req, image);
        UpdateBannerReq updateBannerReq = UpdateBannerReq.builder()
                .bannerId(req.getBannerId())
                .isUse(req.getIsUse())
                .connectAddress(req.getConnectAddress())
                .url(req.getUrl())
                .originalFileName(req.getOriginalFileName())
                .build();
        bannerMapper.updateBanner(updateBannerReq);
        return req;
    }

    private void saveBannerFile(LoginRes user, UploadBannerReq req, MultipartFile file) {
        try {
            fileValidator.validateFile(file, ALLOWED_EXTENSIONS, ALLOWED_CONTENT_TYPES);

            String originalName = file.getOriginalFilename();
            String extension = FileUtil.getExtension(originalName);
            String storedName = UUID.randomUUID() + extension;

            req.setUrl(storedName);
            req.setOriginalFileName(originalName);

            Path bannerDir = Paths.get(uploadPath, "Banner", String.valueOf(req.getBannerId()));
            Files.createDirectories(bannerDir);
            Path targetPath = bannerDir.resolve(storedName);
            Files.copy(file.getInputStream(), targetPath, StandardCopyOption.REPLACE_EXISTING);

        } catch (IOException | IllegalArgumentException e) {
            log.warn("게시글 파일 업로드 중 에러 발생 - user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new CommonExceptions(FILE_UPLOAD_FAILED);
        }
    }

    @Transactional(readOnly = true)
    public List<GetBannerRes> getBanner(LoginRes user) {
        return bannerMapper.getBannerList();
    }

    @Transactional
    public UpdateBannerReq updateBanner(LoginRes user, UpdateBannerReq req, MultipartFile file) {
        // 기존 파일 삭제
        String deleteFileUrl = bannerMapper.getBanner(req.getBannerId()).getUrl();
        Path filePath = Paths.get(uploadPath, "Banner",
                String.valueOf(req.getBannerId()),
                deleteFileUrl);
        try {
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            log.warn("updateBanner 오류 발생 - user : {}, exceptionMessage : {}", user.getUid(), e.getMessage());
            throw new CommonExceptions(FILE_DELETE_FAIL);
        }
        UploadBannerReq uploadBannerReq = UploadBannerReq.builder()
                .bannerId(req.getBannerId())
                .build();
        saveBannerFile(user, uploadBannerReq, file);

        req.setUrl(uploadBannerReq.getUrl());
        req.setOriginalFileName(uploadBannerReq.getOriginalFileName());

        bannerMapper.updateBanner(req);
        return req;
    }

    @Transactional
    public Void deleteBanner(LoginRes user, Long id) {
        //기존 파일 삭제
        String deleteFileUrl = bannerMapper.getBanner(id).getUrl();
        Path filePath = Paths.get(uploadPath, "Banner",
                String.valueOf(id),
                deleteFileUrl);
        try {
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            log.warn("deleteBanner 오류 발생 - user : {}, exceptionMessage : {}", user.getUid(), e.getMessage());
            throw new CommonExceptions(FILE_DELETE_FAIL);
        }
        bannerMapper.deleteBanner(id);
        return null;
    }
}
