package com.straumann.banner.controller;

import com.straumann.banner.dto.req.UpdateBannerReq;
import com.straumann.banner.dto.req.UploadBannerReq;
import com.straumann.banner.dto.res.GetBannerRes;
import com.straumann.banner.service.BannerService;
import com.straumann.common.DefaultRes;
import com.straumann.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;


@RestController
@RequestMapping("/api/banner")
@RequiredArgsConstructor
@Tag(name = "배너 관리")
@PreAuthorize("hasRole('1')")
public class BannerController {
    private final BannerService bannerService;

    @Operation(summary = "배너 등록", description = "배너를 등록한다.")
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<DefaultRes.ApiResponse<UploadBannerReq>> uploadBanner(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam(value = "image", required = false) MultipartFile image,
            @RequestParam("isUse") Boolean isUse,
            @RequestParam("connectAddress") String connectAddress
    ) {
        UploadBannerReq req = UploadBannerReq.builder()
                .isUse(isUse)
                .connectAddress(connectAddress)
                .build();
        return DefaultRes.build(bannerService.uploadBanner(user, req, image));
    }

    @Operation(summary = "배너 목록 조회", description = "배너 목록을 조회한다.")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<List<GetBannerRes>>> getBanner(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(bannerService.getBanner(user));
    }

    @Operation(summary = "배너 수정", description = "배너를 수정한다.")
    @PatchMapping(consumes = "multipart/form-data")
    public ResponseEntity<DefaultRes.ApiResponse<UpdateBannerReq>> updateBanner(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam("id") Long id,
            @RequestParam(value = "image", required = false) MultipartFile image,
            @RequestParam("isUse") Boolean isUse,
            @RequestParam("connectAddress") String connectAddress
    ) {
        UpdateBannerReq req = UpdateBannerReq.builder()
                .bannerId(id)
                .isUse(isUse)
                .connectAddress(connectAddress)
                .build();
        return DefaultRes.build(bannerService.updateBanner(user, req, image));
    }

    @Operation(summary = "배너 삭제", description = "배너를 삭제한다.")
    @DeleteMapping
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteBanner(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam("id") Long id
    ) {
        return DefaultRes.build(bannerService.deleteBanner(user, id));
    }
}
