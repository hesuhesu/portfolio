package com.healingsam.angeljournal.owner.adminsettings.medicine.request.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.req.MedicineRequestManagementReq;
import com.healingsam.angeljournal.owner.adminsettings.medicine.request.dto.res.MedicineRequestManagementRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.request.service.AdminMedicineRequestService;
import com.healingsam.angeljournal.user.domain.MedicineRequest;
import com.healingsam.angeljournal.user.medicine.request.dto.req.MedicineRequestModifyReq;
import com.healingsam.angeljournal.user.medicine.request.service.MedicineRequestService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/owner/medicine/request")
public class AdminMedicineRequestController {

    private final AdminMedicineRequestService adminMedicineRequestService;
    private final MedicineRequestService medicineRequestService;

    @Operation(summary = "의약품 등록 요청 관리 목록 조회")
    @GetMapping
    public ResponseEntity<ApiResponse<List<MedicineRequestManagementRes>>> medicineRequestManagementList(
        @ParameterObject @Valid MedicineRequestManagementReq request) {

        List<MedicineRequestManagementRes> response = adminMedicineRequestService.findMedicineRequestManagementList(
            request);

        return DefaultRes.build(response);
    }


    @Operation(summary = "의약품 등록 요청 정보 업데이트")
    @PatchMapping("/{oid}")
    public ResponseEntity<ApiResponse<Void>> requestMedicineModify(
        @PathVariable Integer oid,
        @RequestBody @Valid MedicineRequestModifyReq request) {

        request.setOid(oid);

        medicineRequestService.modifyMedicineRequest(request);

        return DefaultRes.buildUpdateMsg();
    }
}
