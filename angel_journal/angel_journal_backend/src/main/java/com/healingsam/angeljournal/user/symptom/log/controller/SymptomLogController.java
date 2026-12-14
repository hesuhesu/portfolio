package com.healingsam.angeljournal.user.symptom.log.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.SymptomLog;
import com.healingsam.angeljournal.user.symptom.log.dto.req.SaveSymptomLogReq;
import com.healingsam.angeljournal.user.symptom.log.dto.req.SymptomLogModifyReq;
import com.healingsam.angeljournal.user.symptom.log.dto.res.SaveSymptomLogRes;
import com.healingsam.angeljournal.user.symptom.log.dto.res.SaveSymptomLogRes.SymptomInfo;
import com.healingsam.angeljournal.user.symptom.log.service.SymptomLogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/symptom-log")
@Tag(name = "증상 로그 API")
public class SymptomLogController {

    private final SymptomLogService symptomLogService;

    @Operation(summary = "증상 기록 저장", description = "메인페이지 처기 기록의 증상 정보를 생성합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<SaveSymptomLogRes>> symptomLogSave(
        @RequestBody @Valid SaveSymptomLogReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        SaveSymptomLogRes response = symptomLogService.saveSymptomLog(request, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "증상 기록 내용 수정")
    @PatchMapping("/{oid}/content")
    public ResponseEntity<ApiResponse<SymptomInfo>> symptomLogModify(
        @Parameter(description = "symptom_log oid") @PathVariable Integer oid,
        @RequestBody @Valid SymptomLogModifyReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        request.setSymptomLogOid(oid);

        SymptomLog saved = symptomLogService.modifySymptomLogContent(request, ao);

        SymptomInfo response = SymptomInfo.builder().name(saved.getSymptom()).oid(saved.getIdx())
            .symptomOid(saved.getSymptomOid()).symptomBaseOid(null).build();

        return DefaultRes.build(response);
    }

    @Operation(summary = "증상 기록 삭제", description = "메인페이지 처치 기록의 증상 정보를 (단일) 삭제합니다.")
    @DeleteMapping("/{symptomLogOid}")
    public ResponseEntity<ApiResponse<Void>> symptomLogRemove(
        @PathVariable Integer symptomLogOid,
        @RequestParam Integer schoolOid, @AuthenticationPrincipal AuthenticationObject ao) {

        symptomLogService.removeSymptomLog(schoolOid, symptomLogOid, ao);

        return DefaultRes.buildDeleteMsg();
    }
}
