package com.healingsam.angeljournal.user.statistics.event.controller;


import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.statistics.category.dto.req.CategoryStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.event.dto.req.EventStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.event.dto.res.EventStatisticsRes;
import com.healingsam.angeljournal.user.statistics.event.service.EventStatisticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 행사 통계 REST 컨트롤러 학교행사(memo1)와 보건행사(memo2) 조회 API를 제공
 */
@RestController
@RequestMapping("/api/statistics/event")
@RequiredArgsConstructor
@Tag(name = "Event Statistics", description = "행사 통계 관리 API")
public class EventStatisticsController {

    private final EventStatisticsService eventStatisticsService;
    private final AuthUtils authUtils;

    /**
     * 행사 통계 조회
     *
     * @param req 검색 조건 (학교, 기간, 학교구분)
     * @return 조회된 행사 목록
     */
    @GetMapping
    @Operation(
        summary = "행사 통계 조회",
        description = "기간 내 학교행사 및 보건행사 목록을 조회합니다. "
            + "OWNER는 모든 학교를 조회 가능하며, ADMIN/USER는 자신이 속한 학교만 조회 가능합니다."
    )
    @ApiResponses(value = {
        @ApiResponse(
            responseCode = "200",
            description = "조회 성공",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = DefaultRes.class)
            )
        ),
        @ApiResponse(
            responseCode = "400",
            description = "잘못된 요청 (날짜 형식, 검증 실패)"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "인증 실패"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "접근 권한 없음 (해당 학교 미소속)"
        )
    })
    public ResponseEntity<DefaultRes.ApiResponse<EventStatisticsRes>> getEventStatistics(
        @Valid @ModelAttribute EventStatisticsSearchReq req,
        @AuthenticationPrincipal JwtAuthenticationFilter.AuthenticationObject ao) {
        authUtils.isSchoolMemberBySchoolOid(req.getSchoolOid());
        EventStatisticsRes result = eventStatisticsService.getEventStatistics(req, ao);
        return DefaultRes.build(result);
    }

    @Operation(summary = "행사검색 집계 엑셀 다운로드")
    @GetMapping("/excel-download")
    public void excel(
        @ParameterObject @Valid EventStatisticsSearchReq request, HttpServletResponse response)
        throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        byte[] file = eventStatisticsService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_행사목록.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
}
