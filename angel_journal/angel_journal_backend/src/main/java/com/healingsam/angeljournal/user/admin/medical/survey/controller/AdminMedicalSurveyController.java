package com.healingsam.angeljournal.user.admin.medical.survey.controller;

import com.healingsam.angeljournal.user.admin.medical.survey.dto.req.AdminMedicalSurveyModifyReq;
import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurvey2Res;
import com.healingsam.angeljournal.user.admin.medical.survey.dto.res.AdminMedicalSurveyPostRes;
import com.healingsam.angeljournal.user.admin.medical.survey.service.AdminMedicalSurveyService;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.domain.AdminMedicalSurvey;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/medical-survey")
@Tag(name = "문진표 질문관리")
public class AdminMedicalSurveyController {

    private final AdminMedicalSurveyService adminMedicalSurveyService;

    @Operation(summary = "문진표 질문관리 조회 by school_oid (없으면 자동 생성)")
    @GetMapping
    public ResponseEntity<ApiResponse<AdminMedicalSurvey2Res>> adminMedicalSurveyDetails(
        @Parameter(description = "학교 oid") @RequestParam Integer schoolOid) {

        AdminMedicalSurvey2Res response = adminMedicalSurveyService.findAdminMedicalSurvey(
            schoolOid);

        return DefaultRes.build(response);
    }

//    @Operation(summary = "문진표 질문관리 생성", description = "환경설정 페이지에서 대기자 문진표 질문관리 데이터를 생성합니다.")
//    @PostMapping
//    public ResponseEntity<ApiResponse<AdminMedicalSurveyPostRes>> adminMedicalSurveyAdd(
//        @RequestBody @Valid
//        AdminMedicalSurveyInsertReq request) {
//
//        adminMedicalSurveyService.saveAdminMedicalSurvey(request);
//
//        AdminMedicalSurveyPostRes response = AdminMedicalSurveyPostRes.builder()
//            .oid(request.getOid())
//            .schoolOid(request.getSchoolOid())
//            .build();
//
//        return DefaultRes.build(response);
//    }

    @Operation(summary = "문진표 질문관리 수정", description = "환경설정 페이지에서 대기자 문진표 질문관리 데이터를 수정합니다.")
    @PatchMapping("/{oid}")
    public ResponseEntity<ApiResponse<AdminMedicalSurvey2Res>> adminMedicalSurveyAdd(
        @PathVariable Integer oid,
        @RequestBody @Valid
        AdminMedicalSurveyModifyReq request) {

        request.setOid(oid);

        AdminMedicalSurvey entity = adminMedicalSurveyService.modifyAdminMedicalSurvey(
            request);

        AdminMedicalSurvey2Res response = entity.toDTO();

        return DefaultRes.build(response);
    }

//    @Operation(summary = "문진표 질문관리 수정", description = "환경설정 페이지에서 대기자 문진표 질문관리 데이터를 수정합니다.")
//    @PatchMapping
//    public ResponseEntity<ApiResponse<AdminMedicalSurveyPostRes>> adminMedicalSurveyAdd(
//        @RequestBody @Valid
//        AdminMedicalSurveyModifyReq request) {
//
//        adminMedicalSurveyService.updateAdminMedicalSurvey(request);
//
//        AdminMedicalSurveyPostRes response = AdminMedicalSurveyPostRes.builder()
//            .oid(request.getOid())
//            .schoolOid(request.getSchoolOid())
//            .build();
//
//        return DefaultRes.build(response);
//    }
}
