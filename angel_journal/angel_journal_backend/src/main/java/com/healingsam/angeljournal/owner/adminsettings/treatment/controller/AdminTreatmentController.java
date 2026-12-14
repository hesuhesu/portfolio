package com.healingsam.angeljournal.owner.adminsettings.treatment.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.req.AdminTreatmentSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.treatment.dto.res.AdminTreatmentSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.treatment.enums.TreatmentCategoryType;
import com.healingsam.angeljournal.owner.adminsettings.treatment.service.AdminTreatmentService;
import com.healingsam.angeljournal.user.statistics.event.dto.req.EventStatisticsSearchReq;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/**
 * 관리자 기간별 처치 누적 집계 API
 */
@RestController
@RequestMapping("/api/owner/treatment")
@RequiredArgsConstructor
@Slf4j
@PreAuthorize("@authUtils.isOwner()")
@Tag(name = "Admin Treatment Statistics", description = "관리자 기간별 처치 누적 집계 API")
public class AdminTreatmentController {

    private final AdminTreatmentService adminTreatmentService;

    /**
     * 기간별 처치 누적 집계 조회
     *
     * @param startDate 시작 일자 (YYYYMMDD)
     * @param endDate   종료 일자 (YYYYMMDD)
     * @param category  분류 (ALL=전체, DRUG=의약품, QUASI=의약외품)
     * @return 처치 누적 집계 데이터
     */
    @GetMapping("/search")
    @Operation(
        summary = "기간별 처치 누적 집계 조회",
        description = "학교급별 처치 현황을 통계로 조회합니다. (오너 권한 필요)",
        responses = {
            @ApiResponse(
                responseCode = "200",
                description = "조회 성공",
                content = @Content(
                    mediaType = "application/json",
                    schema = @Schema(implementation = ApiResponse.class)
                )
            ),
            @ApiResponse(responseCode = "400", description = "입력값 검증 오류"),
            @ApiResponse(responseCode = "401", description = "인증 오류"),
            @ApiResponse(responseCode = "403", description = "권한 오류"),
            @ApiResponse(responseCode = "500", description = "서버 오류")
        }
    )
    public ResponseEntity<DefaultRes.ApiResponse<AdminTreatmentSearchWrapperRes>> searchTreatmentStats(
        @Parameter(description = "시작 일자 (YYYYMMDD)", example = "20250101")
        @RequestParam
        String startDate,

        @Parameter(description = "종료 일자 (YYYYMMDD)", example = "20251231")
        @RequestParam
        String endDate,

        @Parameter(description = "분류 (ALL=전체, DRUG=의약품, QUASI=의약외품)", example = "ALL")
        @RequestParam(defaultValue = "ALL")
        TreatmentCategoryType category) {

        AdminTreatmentSearchReq request = AdminTreatmentSearchReq.builder()
            .startDate(startDate)
            .endDate(endDate)
            .category(category)
            .build();

        // Validation 수동 수행 (RequestParam 사용 시 @Valid 미작동)
        validateRequest(request);

        log.info(
            "[AdminTreatmentController] 기간별 처치 누적 집계 조회: startDate={}, endDate={}, category={}",
            startDate, endDate, category);

        AdminTreatmentSearchWrapperRes response = adminTreatmentService.findTreatmentStats(request);

        return DefaultRes.build(response);
    }

    /**
     * Request 검증
     */
    private void validateRequest(AdminTreatmentSearchReq request) {
        if (request.getStartDate() == null || !request.getStartDate().matches("^\\d{8}$")) {
            throw new IllegalArgumentException("시작 일자는 YYYYMMDD 형식이어야 합니다");
        }
        if (request.getEndDate() == null || !request.getEndDate().matches("^\\d{8}$")) {
            throw new IllegalArgumentException("종료 일자는 YYYYMMDD 형식이어야 합니다");
        }
    }

    @Operation(summary = "기간별 처치 누적집계 엑셀 다운로드")
    @GetMapping("/excel-download")
    public void excel(
        @Parameter(description = "시작 일자 (YYYYMMDD)", example = "20250101")
        @RequestParam
        String startDate,

        @Parameter(description = "종료 일자 (YYYYMMDD)", example = "20251231")
        @RequestParam
        String endDate,

        @Parameter(description = "분류 (ALL=전체, DRUG=의약품, QUASI=의약외품)", example = "ALL")
        @RequestParam(defaultValue = "ALL")
        TreatmentCategoryType category, HttpServletResponse response)
        throws IOException {

        AdminTreatmentSearchReq request = AdminTreatmentSearchReq.builder()
            .startDate(startDate)
            .endDate(endDate)
            .category(category)
            .build();

        // Validation 수동 수행 (RequestParam 사용 시 @Valid 미작동)
        validateRequest(request);

        byte[] file = adminTreatmentService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_기간별_처치_누적집계.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
}
