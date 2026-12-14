package com.straumann.vendor.common.controller;

import com.straumann.common.DefaultRes;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.vendor.common.dto.req.GetVendorDetailReq;
import com.straumann.vendor.common.dto.res.GetVendorDetailRes;
import com.straumann.vendor.common.dto.res.GetVendorListRes;
import com.straumann.vendor.common.service.CommonService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/vendor/common")
@RequiredArgsConstructor
@Tag(name = "기타 거래처 관련 api")
@Slf4j
public class CommonController {
    private final CommonService commonService;

    @Operation(summary = "거래처 드롭박스 조회", description = "가입된 거래처를 목록 형식으로 조회한다.")
    @PreAuthorize("hasRole('1') or hasRole('2') or hasRole('4') or hasRole('5')")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<List<GetVendorListRes>>> getVendorList(
            @AuthenticationPrincipal LoginRes user
    ) {
        return DefaultRes.build(commonService.getVendorList(user));
    }

    @Operation(summary = "거래처 상세정보 조회", description = "거래처 상세정보(사업자등록번호, 이름, 주소, 업태, 종목 등 을 조회한다.)")
    @GetMapping("/detail")
    public ResponseEntity<DefaultRes.ApiResponse<GetVendorDetailRes>> getVendorDetail(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetVendorDetailReq req
    ) {
        return DefaultRes.build(commonService.getVendorDetail(user, req));
    }
}
