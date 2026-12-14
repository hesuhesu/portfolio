package com.healingsam.angeljournal.user.school.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.school.dto.req.BannerTitleModifyReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolAffiliatedStudentReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolAffiliatedWorkerReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolAffiliationReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolClassReq;
import com.healingsam.angeljournal.user.school.dto.req.SchoolGradeReq;
import com.healingsam.angeljournal.user.school.dto.req.SearchSchoolMemberReq;
import com.healingsam.angeljournal.user.school.dto.req.SelectReq;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliatedStudentRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliatedWorkerRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolAffiliationRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolInfoRes;
import com.healingsam.angeljournal.user.school.dto.res.SchoolSearchRes;
import com.healingsam.angeljournal.user.school.dto.res.SearchSchoolMemberRes;
import com.healingsam.angeljournal.user.school.dto.res.SelectRes;
import com.healingsam.angeljournal.user.school.service.SchoolService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/school")
@Slf4j
@Tag(name = "학교 API")
public class SchoolController {

    private final SchoolService schoolService;

    @Operation(summary = "특정 학교 정보 조회")
    @GetMapping("/{oid}")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<SchoolInfoRes>> schoolDetails(@PathVariable Integer oid) {

        SchoolInfoRes response = schoolService.findByOid(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교 검색(페이지네이션)", description = "학교 이름으로 학교 목록을 조회합니다.")
    @GetMapping("/search")
    public ResponseEntity<ApiResponse<List<SchoolSearchRes>>> getSchoolSearchList(
        @ParameterObject @Valid PaginationReq paginationReq,
        @Parameter(description = "입력한 학교 이름") @RequestParam(required = false, defaultValue = "") String keyword) {

        List<SchoolSearchRes> response = schoolService.findSearchList(paginationReq, keyword);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교 선택 관련 처리")
    @PostMapping("/select")
    public ResponseEntity<ApiResponse<SelectRes>> selectSchool(@RequestBody @Valid SelectReq request) {

        SelectRes response = schoolService.selectSchool(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교 소속(학년-반 조합) 목록 조회", description = "학교에 등록된 모든 소속 정보(학년-반 조합)를 조회합니다.")
    @GetMapping("/{schoolOid}/affiliation")
    public ResponseEntity<ApiResponse<List<SchoolAffiliationRes>>> schoolAffiliationList(
        @Schema(description = "학교 oid") @PathVariable Integer schoolOid,
        @ParameterObject @Valid SchoolAffiliationReq request) {

        List<SchoolAffiliationRes> response = schoolService.findSchoolAffiliationList(schoolOid,
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교 학년 목록 조회", description = "특정 학교(유치원)에 있는 학년 목록을 조회합니다.")
    @GetMapping("/{schoolOid}/grade")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<List<String>>> schoolGradeList(
        @Schema(description = "학교 oid") @PathVariable Integer schoolOid,
        @ParameterObject @Valid SchoolGradeReq request) {

        List<String> response = schoolService.findSchoolGradeList(schoolOid, request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "학교 반 목록 조회", description = "특정 학교(유치원)의 특정 학년에 속한 반 목록을 조회합니다.")
    @GetMapping("/{schoolOid}/class")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<List<String>>> schoolClassList(
        @Schema(description = "학교 oid") @PathVariable Integer schoolOid,
        @ParameterObject @Valid SchoolClassReq request
    ) {

        List<String> response = schoolService.findSchoolClassList(schoolOid, request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "특정 반 학생 조회", description = "특정 학교 반에 속한 학생 목록을 조회합니다.")
    @GetMapping("/{schoolOid}/student")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<List<SchoolAffiliatedStudentRes>>> schoolAffiliatedStudentList(
        @PathVariable Integer schoolOid,
        @ParameterObject @Valid SchoolAffiliatedStudentReq request) {

        List<SchoolAffiliatedStudentRes> response = schoolService.findSchoolAffiliatedStudentList(
            schoolOid, request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "특정 학교 소속 교직원 조회", description = "특정 학교에 속한 교직원 목록을 조회합니다.")
    @GetMapping("/{schoolOid}/worker")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<List<SchoolAffiliatedWorkerRes>>> schoolAffiliatedWorkerList(
        @PathVariable Integer schoolOid,
        @ParameterObject @Valid SchoolAffiliatedWorkerReq request) {

        List<SchoolAffiliatedWorkerRes> response = schoolService.findSchoolAffiliatedWorkerList(
            schoolOid, request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "특정 학교 소속 인원 검색", description = "특정 학교에 속한 인원을 검색합니다.")
    @GetMapping("{schoolOid}/member")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<List<SearchSchoolMemberRes>>> schoolMemberList(
        @PathVariable Integer schoolOid,
        @ParameterObject @Valid SearchSchoolMemberReq request) {

        request.setSchoolOid(schoolOid);

        if (request.getKeyword() == null || request.getKeyword().isEmpty()) {
            request.setKeyword("");
        }

        List<SearchSchoolMemberRes> response = schoolService.findSchoolMember(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "메인페이지 상단 배너 제목 수정", description = "메인페이지 상단 배너 제목을 업데이트 합니다.")
    @PutMapping("/{schoolOid}/banner-title")
    @PreAuthorize("@authUtils.isSchoolMember()")
    public ResponseEntity<ApiResponse<Void>> bannerTileModify(@PathVariable Integer schoolOid,
        @RequestBody @Valid BannerTitleModifyReq request) {

        request.setSchoolOid(schoolOid);

        schoolService.modifyBannerTitle(request);

        return DefaultRes.buildUpdateMsg();
    }

}
