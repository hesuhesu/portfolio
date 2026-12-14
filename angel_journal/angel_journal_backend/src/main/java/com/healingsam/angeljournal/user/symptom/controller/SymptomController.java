package com.healingsam.angeljournal.user.symptom.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.domain.Symptom;
import com.healingsam.angeljournal.user.symptom.dto.req.SymptomListReq;
import com.healingsam.angeljournal.user.symptom.dto.req.SymptomPostReq;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomListRes;
import com.healingsam.angeljournal.user.symptom.dto.res.SymptomRes;
import com.healingsam.angeljournal.user.symptom.service.SymptomService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/symptom")
@Tag(name = "증상 API")
public class SymptomController {

    private final SymptomService symptomService;

    @Operation(summary = "특정 학교, 증상계통에 속한 증상 목록 조회", description = "특정 학교, 증상계통에 속한 증상 목록을 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<SymptomRes>>> symptomListInSchool(
        @Valid @ModelAttribute SymptomListReq request) {

        List<SymptomRes> response = symptomService.findSymptomListInSchool(
            request.getSymptomCategoryCode(), request.getSchoolOid());

        return DefaultRes.build(response);
    }

    @Operation(summary = "병명목록 전체 조회")
    @GetMapping("/all")
    public ResponseEntity<ApiResponse<List<SymptomListRes>>> symptomListAll(
        @RequestParam Integer schoolOid) {

        List<SymptomListRes> response = symptomService.findAllSymptomList(schoolOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "병명 정보 생성/수정")
    @PostMapping
    public ResponseEntity<ApiResponse<List<Symptom>>> postSymptomDetail(
        @RequestBody @Valid SymptomPostReq request) {

        List<Symptom> response = symptomService.postSymptomDetail(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "병명 정보 삭제")
    @DeleteMapping("/{oid}")
    public ResponseEntity<ApiResponse<Void>> deleteSymptomDetail(
        @Parameter(description = "병명 oid") @PathVariable Integer oid,
        @RequestParam Integer schoolOid) {

        symptomService.removeSymptomDetail(oid, schoolOid);

        return DefaultRes.buildDeleteMsg();
    }
}
