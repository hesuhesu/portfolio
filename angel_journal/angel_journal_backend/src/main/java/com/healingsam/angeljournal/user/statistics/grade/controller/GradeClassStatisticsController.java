package com.healingsam.angeljournal.user.statistics.grade.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.member.dto.res.MemberRes;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentListReq;
import com.healingsam.angeljournal.user.statistics.grade.dto.req.GradeClassStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.grade.dto.res.GradeClassStatisticsWrapperRes;
import com.healingsam.angeljournal.user.statistics.grade.service.GradeClassStatisticsService;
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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 학년/반/월별 통계 REST Controller
 * <p>
 * 기준(aggregationBasis)에 따라 다른 구조의 통계 데이터를 반환합니다: - GRADE: 학년별 집계 - CLASS: 반별 집계 (학년-반) - MONTH: 월별
 * 집계
 */
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/statistics/grade")
@Tag(name = "학년/반/월별 통계 API", description = "학년/반/월별 집계 통계 조회")
public class GradeClassStatisticsController {

    private final GradeClassStatisticsService gradeClassStatisticsService;
    private final AuthUtils authUtils;

    /**
     * 학년/반/월별 통계 조회
     *
     * @param request 검색 조건 (aggregationBasis 필수)
     * @param ao      인증 객체
     * @return 기준별 집계된 통계 데이터
     */
    @GetMapping("/search")
    @Operation(
        summary = "학년/반/월별 통계 조회",
        description = """
            학교/학년/반 조건으로 집계 통계를 조회합니다.
            
            **기준별 응답 구조**:
            - aggregationBasis=GRADE: 학년별로 집계 (rowKey='1', '2', '3')
            - aggregationBasis=CLASS: 반별로 집계 (rowKey='1-1', '1-2', ...)
            - aggregationBasis=MONTH: 월별로 집계 (rowKey='2024-03', '2024-04', ...)
            
            **데이터 포함 범위**:
            - startDate와 endDate 사이의 모든 건강일지 포함
            - 누락된 월/반/학년도 0으로 자동 채움
            
            **차트 데이터**:
            - categoryChart: 증상 계통별 Top 5 + etc
            - symptomCharts: 계통별 증상 Top 5 + etc
            - monthlyCategoryCharts: 월별 계통 변동
            - monthlySymptomCharts: 월별 증상 변동
            
            **권한**:
            - OWNER: 모든 학교 조회 가능
            - ADMIN/USER: 소속 학교만 조회 가능
            """
    )
    @ApiResponses({
        @ApiResponse(
            responseCode = "200",
            description = "통계 조회 성공",
            content = @Content(
                mediaType = "application/json",
                schema = @Schema(implementation = GradeClassStatisticsWrapperRes.class)
            )
        ),
        @ApiResponse(
            responseCode = "400",
            description = "잘못된 요청 (파라미터 검증 실패)"
        ),
        @ApiResponse(
            responseCode = "401",
            description = "미인증 사용자"
        ),
        @ApiResponse(
            responseCode = "403",
            description = "접근 권한 없음"
        )
    })

    public ResponseEntity<DefaultRes.ApiResponse<GradeClassStatisticsWrapperRes>> search(
        @ParameterObject @Valid GradeClassStatisticsSearchReq request,
        @AuthenticationPrincipal AuthenticationObject ao
    ) {
        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        GradeClassStatisticsWrapperRes response =
            gradeClassStatisticsService.findGradeClassStatistics(ao, request);

        response.setAggregationBasis(request.getAggregationBasis());

        return DefaultRes.build(response);
    }

    @Operation(summary = "학년 반 월별 집계 엑셀 다운로드")
    @GetMapping("/excel-download")
    public void excel(
        @ParameterObject @Valid GradeClassStatisticsSearchReq request, HttpServletResponse response)
        throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        byte[] file = gradeClassStatisticsService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_학년_반_월별_집계.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
}
