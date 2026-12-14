package com.healingsam.angeljournal.owner.adminsettings.frequency.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.req.AdminFrequencySearchReq;
import com.healingsam.angeljournal.owner.adminsettings.frequency.dto.res.AdminFrequencySearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.frequency.service.AdminFrequencyExcelService;
import com.healingsam.angeljournal.owner.adminsettings.frequency.service.AdminFrequencyService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

/**
 * 다빈도 약품현황 Controller
 */
@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/owner/frequency")
@Tag(name = "Owner - Frequency", description = "관리자 > 다빈도 약품현황 API")
@PreAuthorize("@authUtils.isOwner()")
public class AdminFrequencyController {

    private final AdminFrequencyService adminFrequencyService;
    private final AdminFrequencyExcelService adminFrequencyExcelService;

    /**
     * 다빈도 약품현황 검색
     *
     * @param request 검색 조건
     * @return 약품 사용 통계
     */
    @GetMapping("/search")
    @Operation(
            summary = "다빈도 약품현황 검색",
            description = "대상별(유치원/초등/중등/고등) 다빈도 약품 사용 현황을 조회합니다."
    )
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "조회 성공",
                    content = @Content(schema = @Schema(implementation = AdminFrequencySearchWrapperRes.class))
            ),
            @ApiResponse(responseCode = "400", description = "잘못된 요청 (Validation 실패)"),
            @ApiResponse(responseCode = "403", description = "권한 없음 (Owner 권한 필요)")
    })
    public ResponseEntity<DefaultRes.ApiResponse<AdminFrequencySearchWrapperRes>> search(
            @ParameterObject @Valid AdminFrequencySearchReq request
    ) {
        log.info("다빈도 약품현황 검색 요청 - targets: {}, gender: {}, 기간: {} ~ {}",
                request.getTargets(), request.getGender(), request.getStartDate(), request.getEndDate());

        AdminFrequencySearchWrapperRes response = adminFrequencyService.findMedicineUsageStats(request);

        return DefaultRes.build(response);
    }

    /**
     * 다빈도 약품현황 엑셀 다운로드
     *
     * @param request 검색 조건
     * @return 엑셀 파일
     * @throws IOException 파일 생성 오류
     */
    @GetMapping("/excel-download")
    @Operation(
            summary = "다빈도 약품현황 엑셀 다운로드",
            description = "다빈도 약품현황 데이터를 엑셀 파일로 다운로드합니다."
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "다운로드 성공"),
            @ApiResponse(responseCode = "400", description = "잘못된 요청 (Validation 실패)"),
            @ApiResponse(responseCode = "403", description = "권한 없음 (Owner 권한 필요)"),
            @ApiResponse(responseCode = "500", description = "서버 오류 (엑셀 생성 실패)")
    })
    public ResponseEntity<ByteArrayResource> downloadExcel(
            @ParameterObject @Valid AdminFrequencySearchReq request
    ) throws IOException {
        log.info("다빈도 약품현황 엑셀 다운로드 요청 - targets: {}, gender: {}, 기간: {} ~ {}",
                request.getTargets(), request.getGender(), request.getStartDate(), request.getEndDate());

        ByteArrayResource resource = adminFrequencyExcelService.generateExcel(request);

        // 파일명 생성 (예: 다빈도약품현황_20250113_143052.xlsx)
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String filename = "다빈도약품현황_" + timestamp + ".xlsx";
        String encodedFilename = URLEncoder.encode(filename, StandardCharsets.UTF_8).replaceAll("\\+", "%20");

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename*=UTF-8''" + encodedFilename)
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .contentLength(resource.contentLength())
                .body(resource);
    }
}
