package com.healingsam.angeljournal.user.treatment.log.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.domain.TreatmentLog;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentLogModifyReq;
import com.healingsam.angeljournal.user.treatment.log.dto.req.TreatmentReq;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentInfoRes;
import com.healingsam.angeljournal.user.treatment.log.dto.res.TreatmentRes;
import com.healingsam.angeljournal.user.treatment.log.service.TreatmentLogService;
import io.swagger.v3.oas.annotations.Operation;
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
@RequestMapping("/api/treatment-log")
@Tag(name = "처치 기록 API")
public class TreatmentLogController {

    private final TreatmentLogService treatmentLogService;

    @Operation(summary = "처치 기록 저장", description = "메인페이지에서 처치 정보를 저장합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<TreatmentRes>> treatmentSave(
        @RequestBody @Valid TreatmentReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        TreatmentRes response = treatmentLogService.saveTreatment(request, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "처치 기록 내용 수정")
    @PatchMapping("/{oid}/content")
    public ResponseEntity<ApiResponse<TreatmentInfoRes>> treatmentContentModify(
        @PathVariable Integer oid,
        @RequestBody @Valid TreatmentLogModifyReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        request.setTreatmentLogOid(oid);

        TreatmentLog updated = treatmentLogService.modifyTreatmentLogContent(request, ao);

        TreatmentInfoRes response = TreatmentInfoRes.builder().treatmentLogOid(updated.getIdx())
            .treatment(updated.getTreatment())
            .treatmentHandwritingYn(updated.getHandwritingYn())
            .treatmentCode(updated.getTreatCd()).build();

        return DefaultRes.build(response);
    }

    @Operation(summary = "처치 기록 삭제", description = "메인페이지 처기 기록의 처치 정보를 (단일) 삭제합니다.")
    @DeleteMapping("/{treatmentLogOid}")
    public ResponseEntity<ApiResponse<Void>> treatmentLogRemove(
        @PathVariable Integer treatmentLogOid,
        @RequestParam Integer schoolOid,
        @AuthenticationPrincipal AuthenticationObject ao) {

        treatmentLogService.removeTreatmentLog(schoolOid, treatmentLogOid, ao);

        return DefaultRes.buildDeleteMsg();
    }

}
