package com.healingsam.angeljournal.user.external.person.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.utils.AuthUtils;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonHealthModifyReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonModifyReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonOidReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonSaveAllReq;
import com.healingsam.angeljournal.user.external.person.dto.req.ExternalPersonSaveReq;
import com.healingsam.angeljournal.user.external.person.dto.res.ExternalPersonRes;
import com.healingsam.angeljournal.user.external.person.dto.res.ExternalPersonSaveRes;
import com.healingsam.angeljournal.user.external.person.service.ExternalPersonService;
import com.healingsam.angeljournal.user.student.dto.req.StudentOidReq;
import com.healingsam.angeljournal.user.student.dto.res.RemoveCheckRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/external-person")
@Tag(name = "외부인 API")
public class ExternalPersonController {

    private final ExternalPersonService externalPersonService;
    private final AuthUtils authUtils;

    @Operation(summary = "외부학생/외부인 목록 조회")
    @GetMapping
    public ResponseEntity<ApiResponse<List<ExternalPersonRes>>> getAllExternalPerson(
        @ParameterObject @Valid ExternalPersonReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        List<ExternalPersonRes> response = externalPersonService.externalPersonList(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "외부학생/외부인 등록")
    @PostMapping
    public ResponseEntity<ApiResponse<ExternalPersonSaveRes>> externalPersonSave(
        @RequestBody @Valid ExternalPersonSaveReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        ExternalPersonSaveRes response = externalPersonService.saveExternalPerson(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "외부학생/외부인 다중 등록")
    @PostMapping("/list")
    public ResponseEntity<ApiResponse<List<ExternalPersonSaveRes>>> externalPersonSaveAll(
        @RequestBody @Valid ExternalPersonSaveAllReq request) {

        List<ExternalPersonSaveRes> response = externalPersonService.saveAlExternalPerson(
            request.getList());

        return DefaultRes.build(response);
    }

    @Operation(summary = "외부학생/기타외부인 건강상태/주의사항 수정")
    @PatchMapping("/{oid}/health")
    public ResponseEntity<ApiResponse<Void>> workerHealthModify(
        @PathVariable Integer oid,
        @RequestBody @Valid ExternalPersonHealthModifyReq request) {

        request.setExternalPersonOid(oid);

        externalPersonService.modifyHealth(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "외부학생/기타외부인 정보 수정(일괄)")
    @PatchMapping
    public ResponseEntity<ApiResponse<Void>> modifyExternalPerson(
        @RequestBody @Valid List<@Valid ExternalPersonModifyReq> request) {

        externalPersonService.modifyExternalPerson(request);

        return DefaultRes.buildUpdateMsg();
    }

    @Operation(summary = "외부학생/기타외부인 삭제 체크")
    @PostMapping("/remove-check")
    public ResponseEntity<ApiResponse<RemoveCheckRes>> externalPersonRemoveCheck(
        @RequestBody StudentOidReq request) {

        RemoveCheckRes response = externalPersonService.removeCheck(request.getStudentOid());

        return DefaultRes.build(response);
    }

    @Operation(summary = "외부학생/기타외부인 삭제")
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> removeExternalPerson(
        @RequestBody @Valid ExternalPersonOidReq request) {

        authUtils.isSchoolMemberBySchoolOid(request.getSchoolOid());

        externalPersonService.removeExternalPerson(
            request.getExternalPersonOid(), request.getSchoolOid());

        return DefaultRes.buildDeleteMsg();
    }
}
