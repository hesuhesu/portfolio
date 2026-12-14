package com.healingsam.angeljournal.user.diary.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.diary.dto.req.DiaryReq;
import com.healingsam.angeljournal.user.diary.dto.req.DiarySaveReq;
import com.healingsam.angeljournal.user.diary.dto.req.BannerContentModifyReq;
import com.healingsam.angeljournal.user.diary.dto.res.DiaryRes;
import com.healingsam.angeljournal.user.diary.dto.res.DiarySaveRes;
import com.healingsam.angeljournal.user.diary.service.DiaryService;
import com.healingsam.angeljournal.user.diary.dto.req.DailyReportReq;
import com.healingsam.angeljournal.user.diary.dto.res.DailyReportRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/diary")
@Tag(name = "일지 API")
public class DiaryController {

    private final DiaryService diaryService;
    private final AuthUtils authUtils;

    @Operation(summary = "특정 날짜 일지 조회", description = "특정 날짜를 기준으로 일지 정보를 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<DiaryRes>> diaryList(@ParameterObject @Valid DiaryReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        DiaryRes response = diaryService.findDiaryByDate(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "특정 날짜 일지 등록", description = "특정 날짜를 기준으로 등록된 일지가 없을 시 새로 등록합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<DiarySaveRes>> diaryAdd(
        @RequestBody @Valid DiarySaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        DiarySaveRes response = diaryService.saveDiary(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "메인페이지 메모 배너 내용 수정", description = "메인페이지 상단의 메모 매너 내용을 업데이트합니다.")
    @PutMapping("/banner-content")
    public ResponseEntity<ApiResponse<Void>> bannerContentModify(
        @RequestBody @Valid BannerContentModifyReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        diaryService.modifyBannerContent(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "증상계통별 일일 집계", description = "증상계통별 일일 집계 데이터를 조회합니다.")
    @GetMapping("/{diaryOid}/daily-report")
    public ResponseEntity<ApiResponse<List<DailyReportRes>>> dailyReport(
        @PathVariable Integer diaryOid, @Valid @ParameterObject DailyReportReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        request.setDiaryOid(diaryOid);

        // 기본은 교직원 포함
        if (request.getHasWorker() == null) {
            request.setHasWorker(true);
        }

        List<DailyReportRes> response = diaryService.findDailyReport(request);

        return DefaultRes.build(response);
    }

//    @Operation(summary = "처치 및 처방 기록 조회", description = "메인페이지 처치 및 처방 기록을 조회합니다.")
//    @GetMapping("/{diaryOid}/treatment-log")
//    public ResponseEntity<ApiResponse<List<DiaryLogRes>>> getDiaryLogs(
//        @PathVariable Integer diaryOid,
//        @Schema(description = "정렬 기준 (asc | desc)", example = "asc")
//        @RequestParam(required = false, defaultValue = "") String orderby) {
//
//        List<DiaryLogRes> response = diaryService.getDiaryLogList(diaryOid, orderby);
//
//        return DefaultRes.build(response);
//    }
}
