package com.healingsam.angeljournal.owner.adminsettings.room.controller;

import com.healingsam.angeljournal.owner.adminsettings.room.dto.req.AdminRoomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.room.dto.res.AdminRoomSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.room.service.AdminRoomExcelService;
import com.healingsam.angeljournal.owner.adminsettings.room.service.AdminRoomService;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@Tag(name = "지역별 보건실 이용현황 API", description = "지역별 보건실 이용현황 조회")
@RequestMapping("/api/owner/room")
@PreAuthorize("@authUtils.isOwner()")
public class AdminRoomController {

    private final AdminRoomService adminRoomService;
    private final AdminRoomExcelService adminRoomExcelService;

    @GetMapping("/search")
    @Operation(summary = "지역별 보건실 이용현황 조회", description = "지역별 보건실 이용현황을 검색하여 조회합니다.")
    public ResponseEntity<ApiResponse<AdminRoomSearchWrapperRes>> search(
        @ParameterObject @Valid AdminRoomSearchReq request) {

        request.setDateOrder(); // 기간 순서 자동 정렬

        AdminRoomSearchWrapperRes response = adminRoomService.findRoomUsageStats(request);

        return DefaultRes.build(response);
    }

    @GetMapping("/excel-download")
    @Operation(summary = "보건실 이용현황 엑셀 다운로드", description = "/search와 동일한 조건으로 엑셀 파일을 다운로드합니다.")
    public void downloadExcel(
        @ParameterObject @Valid AdminRoomSearchReq request,
        HttpServletResponse response) {

        request.setDateOrder(); // 기간 순서 자동 정렬

        adminRoomExcelService.downloadExcel(request, response);
    }
}
