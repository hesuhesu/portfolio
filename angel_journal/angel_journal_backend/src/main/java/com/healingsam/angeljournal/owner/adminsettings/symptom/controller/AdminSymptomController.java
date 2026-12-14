package com.healingsam.angeljournal.owner.adminsettings.symptom.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByCategoryReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByRegionReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.req.AdminSymptomTop10ByTargetCategoryReq;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.symptom.dto.res.AdminSymptomTop10Res;
import com.healingsam.angeljournal.owner.adminsettings.symptom.service.AdminSymptomExcelService;
import com.healingsam.angeljournal.owner.adminsettings.symptom.service.AdminSymptomService;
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
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequiredArgsConstructor
@Tag(name = "증상별 집계 API", description = "증상별 이용현황 조회 및 엑셀 다운로드")
@RequestMapping("/api/owner/symptom")
@PreAuthorize("@authUtils.isOwner()")
public class AdminSymptomController {

    private final AdminSymptomService adminSymptomService;
    private final AdminSymptomExcelService adminSymptomExcelService;

    @GetMapping("/search")
    @Operation(
        summary = "증상별 이용현황 조회",
        description = "증상별 이용현황을 검색하여 조회합니다. 테이블1(학교급별)과 테이블2(지역별)을 함께 반환합니다."
    )
    public ResponseEntity<DefaultRes.ApiResponse<AdminSymptomSearchWrapperRes>> search(
        @ParameterObject @Valid AdminSymptomSearchReq request
    ) {
        // 날짜 순서 자동 정렬 (startDate > endDate인 경우 스왑)
        request.setDateOrder();

        AdminSymptomSearchWrapperRes response = adminSymptomService.findSymptomUsageStats(request);

        return DefaultRes.build(response);
    }

    @GetMapping("/excel-download")
    @Operation(
        summary = "기간별 병명 누적 집계 엑셀 다운로드"
    )
    public void downloadExcel(
        @ParameterObject @Valid AdminSymptomSearchReq request,
        HttpServletResponse response
    ) throws java.io.IOException {
        // 날짜 순서 자동 정렬
        request.setDateOrder();

        byte[] file = adminSymptomExcelService.downloadExcel(request, response);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_기간별_병명_누적_집계.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @GetMapping("/top10-by-target-category/excel-download")
    @Operation(
        summary = "증상 Top 10 조회 - 특정 학교급 엑셀 다운로드"
    )
    public void downloadExcel(
        @ParameterObject @Valid AdminSymptomTop10ByTargetCategoryReq request,
        HttpServletResponse response
    ) throws java.io.IOException {
        // 날짜 순서 자동 정렬
        request.setDateOrder();

        byte[] file = adminSymptomExcelService.downloadExcelTop10ByCategory(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_기간별_병명_누적_집계_학교급_Top10.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @GetMapping("/top10-by-target-category")
    @Operation(
        summary = "증상 Top 10 조회 - 특정 학교급 + 특정 카테고리",
        description = "테이블1 증상별비율 데이터 클릭 시 사용. 특정 학교급에서 특정 증상 카테고리 내 상세 증상 Top 10을 조회합니다. 예: 초등학교의 외상(A) 카테고리 내 상세 증상 Top 10"
    )
    public ResponseEntity<DefaultRes.ApiResponse<List<AdminSymptomTop10Res>>> getTop10ByTargetCategory(
        @ParameterObject @Valid AdminSymptomTop10ByTargetCategoryReq request
    ) {
        List<AdminSymptomTop10Res> response = adminSymptomService.findTop10ByTargetCategory(
            request);
        return DefaultRes.build(response);
    }

    @GetMapping("/top10-by-category")
    @Operation(
        summary = "증상 Top 10 조회 - 전체 학교급 + 특정 카테고리",
        description = "테이블1 증상컬럼헤더 클릭 시 사용. 전체 학교급 통합하여 특정 증상 카테고리 내 상세 증상 Top 10을 조회합니다. 예: 전체 학교의 외상(A) 카테고리 내 상세 증상 Top 10"
    )
    public ResponseEntity<DefaultRes.ApiResponse<List<AdminSymptomTop10Res>>> getTop10ByCategory(
        @ParameterObject @Valid AdminSymptomTop10ByCategoryReq request
    ) {
        List<AdminSymptomTop10Res> response = adminSymptomService.findTop10ByCategory(request);
        return DefaultRes.build(response);
    }

    @GetMapping("/top10-by-region")
    @Operation(
        summary = "증상 Top 10 조회 - 특정 지역",
        description = "테이블2 지역별비율 데이터 클릭 시 사용. 특정 지역 내 상세 증상 Top 10을 조회합니다. 예: 서울특별시의 상세 증상 Top 10"
    )
    public ResponseEntity<DefaultRes.ApiResponse<List<AdminSymptomTop10Res>>> getTop10ByRegion(
        @ParameterObject @Valid AdminSymptomTop10ByRegionReq request
    ) {
        List<AdminSymptomTop10Res> response = adminSymptomService.findTop10ByRegion(request);
        return DefaultRes.build(response);
    }

    @GetMapping("/top10-by-region/excel-download")
    @Operation(
        summary = "\"증상 Top 10 조회 - 특정 지역 엑셀 다운로드"
    )
    public void downloadExcel(
        @ParameterObject @Valid AdminSymptomTop10ByRegionReq request,
        HttpServletResponse response
    ) throws java.io.IOException {
        // 날짜 순서 자동 정렬
        request.setDateOrder();

        byte[] file = adminSymptomExcelService.downloadExcelTop10ByRegion(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_기간별_병명_누적_집계_지역_Top10.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @PostMapping("/base-symptom")
    @Operation(summary = "기본 명령이 없는 학교에 기본 병명 등록")
    public void baseSymptomAdd() {

        adminSymptomService.saveBaseSymptom();
    }
}
