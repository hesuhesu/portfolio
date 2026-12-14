package com.healingsam.angeljournal.owner.adminsettings.school.controller;

import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolAllowDenyReq;
import com.healingsam.angeljournal.user.domain.MemberSchoolWaiting;
import io.swagger.v3.oas.annotations.Parameter;
import java.security.NoSuchAlgorithmException;
import java.security.spec.InvalidKeySpecException;
import java.util.List;

import org.springdoc.core.annotations.ParameterObject;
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

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolSaveReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.req.AdminSchoolUpdateReq;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.res.AdminSchoolSearchRes;
import com.healingsam.angeljournal.owner.adminsettings.school.dto.res.AdminSchoolSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.school.service.AdminSchoolManagementService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import lombok.RequiredArgsConstructor;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/owner/adminsettings/school")
@Tag(name = "관리자 > 학교 관리")
@PreAuthorize("@authUtils.isOwner()")
@SecurityRequirement(name = "Bearer Authentication")
public class AdminSchoolManagementController {

    private final AdminSchoolManagementService adminSchoolManagementService;

    /**
     * 회원 검색
     *
     * @param request 검색 조건 (keyword, dbsts, limit, pageNo)
     * @return 회원 검색 결과 (data + totalCount + pagination)
     */
    @GetMapping("/search")
    @Operation(summary = "학교 검색", description = "통합 검색어와 사용여부 필터로 회원을 검색합니다.")
    public ResponseEntity<ApiResponse<AdminSchoolSearchWrapperRes>> searchSchools(
        @ParameterObject @Valid AdminSchoolSearchReq request
    ) {
        AdminSchoolSearchWrapperRes response =
            adminSchoolManagementService.searchSchools(request);

        return DefaultRes.build(response);
    }

    /**
     * 학교 상세정보 조회
     *
     * @param schoolOid
     * @param 학교        상세정보 조회
     * @return 메시지
     */
    @GetMapping("/{schoolOid}")
    @Operation(summary = "학교 상세정보 조회", description = "학교의 상세정보를 조회합니다.")
    public ResponseEntity<ApiResponse<AdminSchoolSearchRes>> searchDetail(
        @PathVariable @Positive Integer schoolOid) {

        AdminSchoolSearchRes response = adminSchoolManagementService.searchDetail(schoolOid);
        return DefaultRes.build(response);
    }

    /**
     * 학교 목록 엑셀 다운로드
     *
     * @param request 검색 조건 (keyword, dbsts)
     * @return 엑셀 파일
     */
    @GetMapping("/excel")
    @Operation(summary = "학교 목록 엑셀 다운로드", description = "검색된 학교 목록을 엑셀 파일로 다운로드합니다.")
    public void downloadSchoolListExcel(
        @ParameterObject @Valid AdminSchoolSearchReq request,
        HttpServletResponse response
    ) throws IOException {
        byte[] excelFile = adminSchoolManagementService.downloadSchoolListExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));
        String fileName = URLEncoder.encode(now + "_학교_관리_목록.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(excelFile);
        response.getOutputStream().flush();
    }

    /**
     * 학교 목록 엑셀 업로드
     *
     * @param file 엑셀 파일
     * @return 업로드 결과 메시지
     */
    @PostMapping("/excel")
    @Operation(summary = "학교 목록 엑셀 업로드", description = "엑셀 파일로 학교 목록을 일괄 등록합니다.")
    public ResponseEntity<ApiResponse<String>> uploadSchoolListExcel(
        @RequestParam("file") MultipartFile file
    ) throws IOException {
        String result = adminSchoolManagementService.uploadSchoolListExcel(file);
        return DefaultRes.build(result);
    }

    /**
     * 학교정보 추가
     *
     * @param schoolOid 수정할 회원 OID
     * @param 추가데이터     (학교, 사업자번호, 우편번호, 주소1, 주소2, 지역1, 지역2)
     * @return 수정 완료 메시지
     */
    @Operation(summary = "학교 추가", description = "학교를 추가합니다.")
    @PostMapping("/saveSchool")
    public ResponseEntity<ApiResponse<Void>> saveSchool(
        @RequestBody @Valid AdminSchoolSaveReq request) {

        adminSchoolManagementService.saveSchool(request);

        return DefaultRes.buildSaveMsg();
    }

    /**
     * 학교정보 수정
     *
     * @param schoolOid 수정할 회원 OID
     * @param request   수정 정보 (학교, 사업자번호, 우편번호, 주소1, 주소2, 지역1, 지역2)
     * @return 수정 완료 메시지
     */
    @PutMapping("/schools/{schoolOid}")
    @Operation(summary = "회원정보 수정",
        description = "학교의 상세정보를 수정합니다. 학교명, 사업자번호, 주소")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> updateMember(
        @PathVariable @Positive Integer schoolOid,
        @RequestBody @Valid AdminSchoolUpdateReq request)
        throws NoSuchAlgorithmException, InvalidKeySpecException {
        adminSchoolManagementService.updateSchool(schoolOid, request);
        return DefaultRes.buildUpdateMsg();
    }

    @GetMapping("/waiting")
    @Operation(summary = "학교 등록 신청 목록 조회 (관리자용)")
    public ResponseEntity<ApiResponse<List<MemberSchoolWaiting>>> waitingList(
        @Parameter(description = "검색어") @RequestParam(required = false) String keyword) {

        List<MemberSchoolWaiting> response = adminSchoolManagementService.findWaitingList(keyword);

        return DefaultRes.build(response);
    }

    @GetMapping("/waiting-check")
    @Operation(summary = "학교 등록 신청 목록 존재 여부 (관리자용)")
    public ResponseEntity<ApiResponse<Boolean>> waitingList() {

        return DefaultRes.build(adminSchoolManagementService.findWaitingListCheck());
    }

    @PostMapping("/allow-waiting")
    @Operation(summary = "학교 등록 신청 - 승인 (관리자용)")
    public ResponseEntity<ApiResponse<Void>> waitingAllow(
        @Valid @RequestBody AdminSchoolAllowDenyReq request) {

        adminSchoolManagementService.allowSchool(request.getOid());

        return DefaultRes.buildSuccess();
    }

    @PostMapping("/deny-waiting")
    @Operation(summary = "학교 등록 신청 - 반려 (관리자용)")
    public ResponseEntity<ApiResponse<Void>> waitingDeny(
        @RequestBody @Valid AdminSchoolAllowDenyReq request) {

        adminSchoolManagementService.denySchool(request.getOid());

        return DefaultRes.buildSuccess();
    }

}
