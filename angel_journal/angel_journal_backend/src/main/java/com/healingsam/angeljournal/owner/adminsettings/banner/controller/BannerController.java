package com.healingsam.angeljournal.owner.adminsettings.banner.controller;

import com.healingsam.angeljournal.owner.adminsettings.banner.dto.req.MainBannerModifyReq;
import com.healingsam.angeljournal.owner.adminsettings.banner.dto.res.BannerListRes;
import com.healingsam.angeljournal.owner.adminsettings.banner.service.BannerService;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequiredArgsConstructor
@Tag(name = "배너(Adminsettings) API")
public class BannerController {

    private final BannerService bannerService;

    @Operation(summary = "메인 배너 정보 조회", description = "메인페이지 배너 데이터를 조회합니다.")
    @GetMapping("/api/banner")
    public ResponseEntity<ApiResponse<BannerListRes>> allMainBanners() {

        BannerListRes response = bannerService.findAllMainBanners();

        return DefaultRes.build(response);
    }

    @Operation(summary = "메인 배너 정보 수정", description = "메인페이지 배너 데이터를 수정합니다.")
    @PatchMapping(value = "/api/owner/banner", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ApiResponse<Void>> mainBannerModify(
        @ParameterObject MainBannerModifyReq request,
        @Parameter(description = "큰 배너 파일 (nullable)") @RequestPart(required = false) MultipartFile bigBannerFile,
        @Parameter(description = "작은 배너1 파일 (nullable)") @RequestPart(required = false) MultipartFile smallBanner1File,
        @Parameter(description = "작은 배너2 파일 (nullable)") @RequestPart(required = false) MultipartFile smallBanner2File) {

        if (bigBannerFile != null) {
            request.setBigBannerFile(bigBannerFile);
        }
        if (smallBanner1File != null) {
            request.setSmallBanner1File(smallBanner1File);
        }
        if (smallBanner2File != null) {
            request.setSmallBanner2File(smallBanner2File);
        }

        bannerService.modifyMainBanners(request);

        return DefaultRes.buildUpdateMsg();
    }
}
