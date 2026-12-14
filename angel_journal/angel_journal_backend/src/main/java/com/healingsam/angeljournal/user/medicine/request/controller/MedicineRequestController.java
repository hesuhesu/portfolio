package com.healingsam.angeljournal.user.medicine.request.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.medicine.request.dto.req.MedicineRequestModifyReq;
import com.healingsam.angeljournal.user.medicine.request.dto.req.MedicineRequestSaveReq;
import com.healingsam.angeljournal.user.medicine.request.dto.res.MedicineRequestDetailRes;
import com.healingsam.angeljournal.user.medicine.request.dto.res.MedicineRequestSaveRes;
import com.healingsam.angeljournal.user.medicine.request.service.MedicineRequestService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/medicine/request")
@Tag(name = "의약품(medicine) API")
public class MedicineRequestController {

    private final MedicineRequestService medicineRequestService;

    @Operation(summary = "의약품 등록 요청 목록 조회")
    @GetMapping
    public ResponseEntity<ApiResponse<List<MedicineRequestDetailRes>>> requestMedicineList(
        @RequestParam(required = false) Integer schoolOid,
        @ParameterObject PaginationReq pageRequest) {

        pageRequest.setOffset();

        List<MedicineRequestDetailRes> response = medicineRequestService.findMedicineRequestList(
            schoolOid, pageRequest);

        return DefaultRes.build(response);
    }

    @Operation(summary = "의약품 등록 요청 생성")
    @PostMapping
    public ResponseEntity<ApiResponse<MedicineRequestSaveRes>> requestMedicineSave(
        @RequestBody @Valid MedicineRequestSaveReq request) {

        MedicineRequestSaveRes response = medicineRequestService.saveMedicineRequest(
            request);

        return DefaultRes.build(response);
    }

}
