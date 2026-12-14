package com.ctl.daily.controller;

import com.ctl.common.dto.DefaultRes;
import com.ctl.common.exception.CommonExceptions;
import com.ctl.common.model.Member;
import com.ctl.common.page.res.PageRes;
import com.ctl.daily.dto.req.DailyReportListReq;
import com.ctl.daily.dto.res.DailyReportListItemRes;
import com.ctl.daily.dto.res.DailyReportUploadPreviewRes;
import com.ctl.daily.dto.res.DailyReportUploadRes;
import com.ctl.daily.service.DailyReportService;
import com.ctl.security.annotation.RequireMenuPermission;
import com.ctl.security.menu.MenuId;
import com.ctl.security.menu.MenuPermissionBit;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import static com.ctl.common.exception.enums.ExceptionEnum.FILE_UPLOAD_FAILED;

@RestController
@RequestMapping("/api/daily")
@RequiredArgsConstructor
@Tag(name = "데일리 리포트 API")
@Slf4j
public class DailyReportController {

    private final DailyReportService dailyReportService;

    @Operation(
            summary = "데일리 리포트 목록 조회",
            description = """
                    daily_report_data 목록을 페이징 조회합니다. (기본 page=1, size=20)
                    - searchKeyword: 목록 컬럼 전체 OR 부분 일치 검색
                    - searchField: 컬럼별 다중 필터 JSON 배열 (AND). 예:
                      [{"key":"deliveryNo","value":"8158"},{"key":"coo","value":"KR"}]
                      허용 key: deliveryNo, lineNo, orderNo, materialNo, description, qty, uom,
                      unitPrice, extendedPrice, coo, hts2000, trackNumber
                    - sortBy: id, deliveryNo, lineNo, orderNo, materialNo, description, qty, uom,
                      unitPrice, extendedPrice, coo, hts2000, trackNumber (기본 id DESC)
                    - sortDirection: ASC, DESC
                    """
    )
    @GetMapping
    @RequireMenuPermission(menuId = MenuId.DAILY_REPORT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<PageRes<DailyReportListItemRes>>> getDailyReports(
            @ModelAttribute DailyReportListReq req
    ) {
        return DefaultRes.build(dailyReportService.getDailyReports(req));
    }

    @Operation(
            summary = "데일리 리포트 업로드 미리보기",
            description = """
                    데일리 리포트 엑셀 파일을 분석하여 업로드 결과 요약을 반환합니다.
                    - 1행: 헤더
                    - 2행부터 Delivery No + Line No 기준 중복 및 daily_report_data 등록 여부 확인
                    """
    )
    @PostMapping(value = "/upload/preview", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @RequireMenuPermission(menuId = MenuId.DAILY_REPORT, permissions = MenuPermissionBit.VIEW)
    public ResponseEntity<DefaultRes.ApiResponse<DailyReportUploadPreviewRes>> previewUpload(
            @AuthenticationPrincipal Member member,
            @RequestPart("file") MultipartFile file
    ) {
        try {
            return DefaultRes.build(dailyReportService.previewUpload(file, member));
        } catch (Exception e) {
            log.error("previewUpload 에러 - member : {}, errorMessage : {}", member.getId(), e.getMessage());
            throw new CommonExceptions(FILE_UPLOAD_FAILED);
        }
    }

    @Operation(
            summary = "데일리 리포트 업로드",
            description = """
                    데일리 리포트 엑셀 파일을 파싱하여 daily_report_data에 저장합니다.
                    - 1행: 헤더 (Delivery No, Line No, Order No, Material No, Description, Qty, UOM, UNIT_PRICE, EXTENDED_PRICE, COO, HTS, TRACK_NUMBER)
                    - 2행부터 데이터 저장
                    - Delivery No + Line No 파일 내 중복 시 마지막 행 기준, DB에 동일 키가 있으면 UPDATE, 없으면 INSERT
                    """
    )
    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @RequireMenuPermission(menuId = MenuId.DAILY_REPORT, permissions = MenuPermissionBit.EDIT)
    public ResponseEntity<DefaultRes.ApiResponse<DailyReportUploadRes>> upload(
            @AuthenticationPrincipal Member member,
            @RequestPart("file") MultipartFile file
    ) {
        try {
            return DefaultRes.buildCreateMsg(dailyReportService.upload(file, member));
        } catch (CommonExceptions e) {
            throw e;
        } catch (Exception e) {
            log.error("upload 에러 - member : {}, errorMessage : {}", member.getId(), e.getMessage());
            throw new CommonExceptions(FILE_UPLOAD_FAILED);
        }
    }
}
