package com.healingsam.angeljournal.owner.adminsettings.medicine.controller;

import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.req.AdminMedicineSearchReq;
import com.healingsam.angeljournal.owner.adminsettings.medicine.dto.res.AdminMedicineSearchWrapperRes;
import com.healingsam.angeljournal.owner.adminsettings.medicine.service.AdminMedicineService;
import com.healingsam.angeljournal.owner.adminsettings.medicine.service.AdminMedicineExcelService;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.medicine.service.MedicineService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import java.util.ArrayList;
import java.util.List;
import lombok.Builder;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@Tag(name = "전국 약품별 이용현황 API", description = "전국 약품별 이용현황 조회")
@RequestMapping("/api/owner/medicine")
@PreAuthorize("@authUtils.isOwner()")
public class AdminMedicineController {

    private final AdminMedicineService adminMedicineService;
    private final AdminMedicineExcelService adminMedicineExcelService;
    private final MedicineService medicineService;

    @GetMapping("/search")
    @Operation(summary = "전국 약품별 이용현황 조회", description = "약품별 이용현황을 검색하여 조회합니다.")
    public ResponseEntity<ApiResponse<AdminMedicineSearchWrapperRes>> search(
        @ParameterObject @Valid AdminMedicineSearchReq request) {

        request.setDateOrder(); // 기간 순서 자동 정렬

        AdminMedicineSearchWrapperRes response = adminMedicineService.findMedicineUsageStats(
            request);

        return DefaultRes.build(response);
    }

    @GetMapping("/excel-download")
    @Operation(summary = "약품별 이용현황 엑셀 다운로드", description = "/search와 동일한 조건으로 엑셀 파일을 다운로드합니다.")
    public void downloadExcel(
        @ParameterObject @Valid AdminMedicineSearchReq request,
        HttpServletResponse response) {

        request.setDateOrder(); // 기간 순서 자동 정렬

        adminMedicineExcelService.downloadExcel(request, response);
    }

    @PostMapping("/base-medicine")
    @Operation(summary = "의약품이 없는 학교에 기본 의약품 등록")
    public void baseMedicineAdd() {

        adminMedicineService.saveBaseMedicine();
    }
}
