package com.healingsam.angeljournal.user.usage.status.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryStatusListReq;
import com.healingsam.angeljournal.user.domain.HealthConsultationCard;
import com.healingsam.angeljournal.user.domain.HospitalTransfer;
import com.healingsam.angeljournal.user.usage.status.dto.req.HealthConsultationCardReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HealthConsultationStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HighFrequencyStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HospitalTransferReq;
import com.healingsam.angeljournal.user.usage.status.dto.req.HospitalTransferStudentReq;
import com.healingsam.angeljournal.user.usage.status.dto.res.HealthConsultationStudentRes;
import com.healingsam.angeljournal.user.usage.status.dto.res.HighFrequencyStudentRes;
import com.healingsam.angeljournal.user.usage.status.dto.res.HospitalTransferStudentRes;
import com.healingsam.angeljournal.user.usage.status.dto.res.PdfFileRes;
import com.healingsam.angeljournal.user.usage.status.service.UsageStatusService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.lang.reflect.InvocationTargetException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/usage-status")
@Tag(name = "이용현황 API")
public class UsageStatusController {

    private final UsageStatusService usageStatusService;

    @Operation(summary = "다빈도 이용학생 목록 조회")
    @GetMapping("/student/high-frequency")
    public ResponseEntity<ApiResponse<List<HighFrequencyStudentRes>>> highFrequencyStudentList(
        @ParameterObject @Valid HighFrequencyStudentReq request) {

        List<HighFrequencyStudentRes> response = usageStatusService.findHighFrequencyList(
            request);

        for (HighFrequencyStudentRes res : response) {
            res.setStartDate(request.getStartDate());
            res.setEndDate(request.getEndDate());
        }

        return DefaultRes.build(response);
    }

    @Operation(summary = "다빈도 이용학생 목록 엑셀 다운로드")
    @GetMapping("/student/high-frequency/excel")
    public void excelDownloadByHighFrequency(
        @ParameterObject @Valid HighFrequencyStudentReq request,
        HttpServletResponse response) throws IOException {

        byte[] file = usageStatusService.downloadExcelByHighFrequency(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_다빈도_이용학생_현황.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "병원이송현황 목록 조회")
    @GetMapping("/student/hospital-transfer")
    public ResponseEntity<ApiResponse<List<HospitalTransferStudentRes>>> hospitalTransferStudentList(
        @ParameterObject @Valid HospitalTransferStudentReq request) {

        List<HospitalTransferStudentRes> response = usageStatusService.findHospitalTransferList(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "병원이송현황 데이터 조회")
    @GetMapping("/student/hospital-transfer/{oid}")
    public ResponseEntity<ApiResponse<HospitalTransfer>> hospitalTransferDetails(
        @PathVariable Integer oid) {

        HospitalTransfer response = usageStatusService.findHospitalTransfer(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "건강상담 카드 데이터 조회")
    @GetMapping("/student/health-consultation/{oid}")
    public ResponseEntity<ApiResponse<HealthConsultationCard>> healthConsultationCardDetails(
        @RequestParam Boolean modify,
        @PathVariable Integer oid)
        throws InvocationTargetException, NoSuchMethodException, IllegalAccessException {

        HealthConsultationCard response = usageStatusService.findHealthConsultationCard(
            oid, modify);

        return DefaultRes.build(response);
    }

    @Operation(summary = "건강상담 카드 최근 저장 데이터 조회")
    @GetMapping("/student/health-consultation/last")
    public ResponseEntity<ApiResponse<HealthConsultationCard>> healthConsultationCardLastDetails(
        @Parameter(description = "현재 입력 중인 diary_log_oid") @RequestParam Integer diaryLogOid)
        throws InvocationTargetException, NoSuchMethodException, IllegalAccessException {

        HealthConsultationCard response = usageStatusService.findHealthConsultationCardLast(
            diaryLogOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "병원이송현황 목록 엑셀 다운로드")
    @GetMapping("/student/hospital-transfer/excel")
    public void excelDownloadByHospitalTransfer(
        @ParameterObject @Valid HospitalTransferStudentReq request,
        HttpServletResponse response) throws IOException {

        byte[] file = usageStatusService.downloadExcelByHospitalTransfer(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_병원이송현황.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "건상상담 이용현황 목록 조회")
    @GetMapping("/student/health-consultation")
    public ResponseEntity<ApiResponse<List<HealthConsultationStudentRes>>> healthConsultationStudentList(
        @ParameterObject @Valid HealthConsultationStudentReq request) {

        List<HealthConsultationStudentRes> response = usageStatusService.findHealthConsultationList(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "건상상담 이용현황 목록 엑셀 다운로드")
    @GetMapping("/student/health-consultation/excel")
    public void excelDownloadByHealthConsultation(
        @ParameterObject @Valid HealthConsultationStudentReq request,
        HttpServletResponse response) throws IOException {

        byte[] file = usageStatusService.downloadExcelByHealthConsultation(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_건상상담_이용현황.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "건상상담 및 상담카드 내용 생성/업데이트")
    @PostMapping("/student/health-consultation")
    public ResponseEntity<ApiResponse<HealthConsultationCard>> healthConsultantCardPost(
        @RequestBody @Valid HealthConsultationCardReq request,
        @AuthenticationPrincipal AuthenticationObject ao)
        throws NoSuchFieldException, IllegalAccessException {

        HealthConsultationCard response = usageStatusService.upsertHealthConsultationCard(
            request, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "건상상담 및 상담카드 내용 엑셀 다운로드")
    @GetMapping("/student/health-consultation/{oid}/excel")
    public void excelDownloadByHealthConsultationFile(
        @PathVariable Integer oid,
        HttpServletResponse response) throws IOException {

        byte[] file = usageStatusService.downloadHealthConsultationExcel(oid);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_건강상담_및_상담카드.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "병원이송 기록 내용 생성/업데이트")
    @PostMapping("/student/hospital-transfer")
    public ResponseEntity<ApiResponse<HospitalTransfer>> hospitalTransferPost(
        @RequestBody @Valid HospitalTransferReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        HospitalTransfer response = usageStatusService.upsertHospitalTransfer(
            request, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "병원이송 기록 내용 엑셀 다운로드")
    @GetMapping("/student/hospital-transfer/{oid}/excel")
    public void excelDownloadByHospitalTransfer(
        @PathVariable Integer oid,
        HttpServletResponse response) throws IOException {

        byte[] file = usageStatusService.downloadHospitalTransferExcel(oid);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_병원이송_기록.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }
}
