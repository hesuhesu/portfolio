package com.healingsam.angeljournal.user.diary.log.controller;

import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogHistoryTreatmentReq;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryLogRes;
import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogCopyReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogDeleteReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogExcelReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogRollbackReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryStatusListReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.MainDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.SaveDiaryLogReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.TransferReq;
import com.healingsam.angeljournal.user.diary.log.dto.req.TreatmentHistoryReq;
import com.healingsam.angeljournal.user.diary.log.dto.res.DiaryStatusListRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.MainDiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.SaveDiaryLogRes;
import com.healingsam.angeljournal.user.diary.log.dto.res.TreatmentHistoryRes;
import com.healingsam.angeljournal.user.diary.log.service.DiaryLogService;
import com.healingsam.angeljournal.user.exception.CommonException;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/diary-log")
@Tag(name = "일지 기록(치료 등) API")
public class DiaryLogController {

    private final DiaryLogService diaryLogService;
    private final AuthUtils authUtils;

    @Operation(summary = "처치 및 처방 목록/단일 조회", description = "메인페이지 처치 및 처방 목록을 조회하거나, 단일 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<MainDiaryLogRes>>> mainDiaryLogList(
        @ParameterObject @Valid MainDiaryLogReq request) {

        List<MainDiaryLogRes> response = diaryLogService.findMainDiaryLogList(request);

        return DefaultRes.build(response);

    }

    @Operation(summary = "과거 치료 기록 조회", description = "학생/교직원의 과거 치료 기록을 조회합니다.")
    @GetMapping("/history")
    public ResponseEntity<ApiResponse<TreatmentHistoryRes>> treatmentHistory(
        @Valid @ParameterObject TreatmentHistoryReq request,
        @ParameterObject PaginationReq pageRequest) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        // offset 세팅
        pageRequest.setOffset();

        TreatmentHistoryRes response = diaryLogService.findTreatmentHistory(request, pageRequest);

        return DefaultRes.build(response);
    }

    @Operation(summary = "보건실 이용 현황 목록 조회")
    @GetMapping("/status")
    public ResponseEntity<ApiResponse<List<DiaryStatusListRes>>> diaryStatusList(
        @ParameterObject @Valid DiaryStatusListReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<DiaryStatusListRes> response = diaryLogService.findStatusList(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "로그 일지(처기 기록) 생성/수정", description = "로그 일지(처치 기록)를 생성 및 수정합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<SaveDiaryLogRes>> diaryLogSave(
        @RequestBody SaveDiaryLogReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        SaveDiaryLogRes response = diaryLogService.saveDiaryLog(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "일지 기록 삭제 처리")
    @PatchMapping
    public ResponseEntity<ApiResponse<Void>> diaryLogSetDelete(
        @RequestBody @Valid DiaryLogDeleteReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        diaryLogService.modifyAsDelete(request.getList(), ao);

        return DefaultRes.buildDeleteMsg();
    }

    @Operation(summary = "일지 기록 복사/이동")
    @PostMapping("/move")
    public ResponseEntity<ApiResponse<Void>> diaryLogCopyOrMove(
        @RequestBody @Valid DiaryLogCopyReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        diaryLogService.copyOrMoveDiaryLog(request);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "일지 실행 취소")
    @PostMapping("/rollback")
    public ResponseEntity<ApiResponse<Void>> diaryLogRollback(
        @RequestBody @Valid DiaryLogRollbackReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        diaryLogService.rollbackLog(request);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "메인일지기록 엑셀 다운로드")
    @GetMapping("/excel")
    public void excelDownload(@ParameterObject @Valid DiaryLogExcelReq request,
        HttpServletResponse response) throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

//    	try {
        byte[] excel = diaryLogService.downloadExcel2(request);

        response.setStatus(HttpServletResponse.SC_OK);
        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        String downloadFileName = "학생 처치 및 처방 목록.xlsx";
        String encodedFileName = URLEncoder.encode(downloadFileName, StandardCharsets.UTF_8)
            .replaceAll("\\+", "%20");
        // 톰캣 헤더는 ISO-8859-1 범위만 허용하므로 filename* (RFC 5987)로 한글 파일명을 내려줍니다.
        response.setHeader(
            "Content-Disposition",
            "attachment; filename=\"download.xlsx\"; filename*=UTF-8''" + encodedFileName
        );

        response.getOutputStream().write(excel);
        response.getOutputStream().flush();

//        } catch (CommonException e) {
//            throw e; // 👉 Advice로 그대로 전달
//        } catch (Exception e) {
//            throw new CommonException(
//                "엑셀 다운로드 중 오류가 발생했습니다.",
//                HttpStatus.INTERNAL_SERVER_ERROR
//            );
//        }
    }

    @Operation(summary = "보건이용기록 엑셀 다운로드")
    @GetMapping("/history/excel")
    public void excelHistoryDownload(
        @Valid @ParameterObject TreatmentHistoryReq request,
        @ParameterObject PaginationReq pageRequest,
        HttpServletResponse response) throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        byte[] file = diaryLogService.downloadExcelByHistory(request, pageRequest);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_보건이용기록.xlsx", StandardCharsets.UTF_8)
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "보건실 이용현황 엑셀 다운로드")
    @GetMapping("/status/excel")
    public void excelDownloadByStatus(@ParameterObject @Valid DiaryStatusListReq request,
        HttpServletResponse response) throws IOException {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        byte[] file = diaryLogService.downloadExcelByStatus(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_보건실_이용현황.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "과거 치료 기록 행 번호(실제 처치 및 처방의 몇 번째 행 인지) 조회")
    @GetMapping("/history/order-no")
    public ResponseEntity<ApiResponse<Integer>> getHistoryOrderNo(@RequestParam Integer diaryOid,
        @RequestParam Integer diaryLogOid) {

        int response = diaryLogService.findHistoryOrderNo(diaryOid, diaryLogOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "타사 보건일지 이관")
    @PostMapping("/transfer")
    public ResponseEntity<ApiResponse<Void>> transfer(@ParameterObject @Valid TransferReq request,
        @RequestParam MultipartFile file, @AuthenticationPrincipal AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        request.setFile(file);

        diaryLogService.transferDiaryLog(request, ao);

        return DefaultRes.buildSuccess();
    }

    @Operation(summary = "보건이용기록 처방/처방 복사")
    @PostMapping("/history/copy")
    public ResponseEntity<ApiResponse<DiaryLogRes>> historyTreatmentCopy(@RequestBody
    DiaryLogHistoryTreatmentReq request) {

        DiaryLogRes response = diaryLogService.copyFromHistory(request);

        return DefaultRes.build(response);
    }
}
