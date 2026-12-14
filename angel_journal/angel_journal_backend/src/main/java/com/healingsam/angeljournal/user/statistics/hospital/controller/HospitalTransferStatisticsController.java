package com.healingsam.angeljournal.user.statistics.hospital.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter;
import com.healingsam.angeljournal.user.statistics.all.dto.req.StatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.hospital.dto.req.HospitalTransferStatisticsSearchReq;
import com.healingsam.angeljournal.user.statistics.hospital.dto.res.HospitalTransferStatisticsWrapperRes;
import com.healingsam.angeljournal.user.statistics.hospital.service.HospitalTransferStatisticsService;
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
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * 병원 이송 통계 Controller
 */
@RestController
@RequestMapping("/api/statistics/hospital")
@RequiredArgsConstructor
@Tag(name = "병원 이송 통계", description = "학년별/반별/월별 병원 이송 통계 API")
public class HospitalTransferStatisticsController {

    private final HospitalTransferStatisticsService hospitalTransferStatisticsService;
    private final AuthUtils authUtils;

    /**
     * 병원 이송 통계 조회
     *
     * @param request 조회 요청 정보
     * @param ao      인증 정보
     * @return 병원 이송 통계 응답
     */
    @GetMapping("/search")
    @Operation(summary = "병원 이송 / 건강 상담 통계 조회",
        description = "학년별/반별/월별 기준으로 병원 이송 통계를 조회합니다.",
        parameters = {
            @Parameter(name = "schoolOid", description = "대상 학교 OID (null이면 권한 학교)"),
            @Parameter(name = "schoolSub", description = "학교급 코드 (E:초등, M:중등, H:고등, U:대학, K:유아원, S:특수)"),
            @Parameter(name = "genderIncluded", description = "성별 포함 여부"),
            @Parameter(name = "aggregationBasis", description = "집계 기준 (GRADE:학년별, CLASS:반별, MONTH:월별)"),
            @Parameter(name = "startDate", description = "시작 날짜 (yyyymmdd)"),
            @Parameter(name = "endDate", description = "종료 날짜 (yyyymmdd)")
        })
    @ApiResponse(responseCode = "200",
        description = "조회 성공",
        content = @Content(schema = @Schema(implementation = HospitalTransferStatisticsWrapperRes.class)))
    public ResponseEntity<DefaultRes.ApiResponse<HospitalTransferStatisticsWrapperRes>> search(
        @ParameterObject @Valid HospitalTransferStatisticsSearchReq request,
        @AuthenticationPrincipal JwtAuthenticationFilter.AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        HospitalTransferStatisticsWrapperRes response =
            hospitalTransferStatisticsService.findHospitalTransferStatistics(ao, request);

        return DefaultRes.build(response);
    }


    @Operation(summary = "병원이송/건상상담 집계 엑셀 다운로드")
    @GetMapping("/excel-download")
    public void excel(
        @ParameterObject @Valid HospitalTransferStatisticsSearchReq request,
        HttpServletResponse response)
        throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        byte[] file = hospitalTransferStatisticsService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_병원이송_집계.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
}
