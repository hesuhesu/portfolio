package com.healingsam.angeljournal.user.medicine.controller;

import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.common.PaginationReq;
import com.healingsam.angeljournal.user.authentication.security.JwtAuthenticationFilter.AuthenticationObject;
import com.healingsam.angeljournal.user.bang1004.dto.req.DrugItemReq;
import com.healingsam.angeljournal.user.bang1004.dto.res.DrugItemRes;
import com.healingsam.angeljournal.user.bang1004.service.Bang1004Service;
import com.healingsam.angeljournal.user.diary.log.dto.req.DiaryLogExcelReq;
import com.healingsam.angeljournal.user.domain.MedStock;
import com.healingsam.angeljournal.user.domain.Medicine;
import com.healingsam.angeljournal.user.medicine.dto.req.MedicineModifyReq;
import com.healingsam.angeljournal.user.medicine.dto.req.MedicineSaveReq;
import com.healingsam.angeljournal.user.medicine.dto.res.MedicineRes;
import com.healingsam.angeljournal.user.medicine.service.MedicineService;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockSaveReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineStockSaveReq.StockType;
import com.healingsam.angeljournal.user.medicine.stock.dto.req.MedicineUsingHistoryReq;
import com.healingsam.angeljournal.user.medicine.stock.dto.res.MedicineStockRes;
import com.healingsam.angeljournal.user.medicine.stock.dto.res.MedicineUsingHistoryRes;
import com.healingsam.angeljournal.user.medicine.stock.service.MedicineStockService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/medicine")
@Tag(name = "의약품(medicine) API")
public class MedicineController {

    private final MedicineService medicineService;
    private final MedicineStockService medicineStockService;
    private final Bang1004Service bang1004Service;

    @Operation(summary = "등록된 학교 약품 목록 조회", description = "전체 약품 목록을 조회하거나, 특정 학교에 등록된 약풍 목록을 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<MedicineRes>>> registeredMedicineList(
        @RequestParam Integer schoolOid) {

        List<MedicineRes> response = medicineService.findRegisteredMdicineList(
            schoolOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "천사방 약품 상세 조회")
    @GetMapping("/bang/{oid}")
    public ResponseEntity<ApiResponse<DrugItemRes>> bangMedicineInfo(@PathVariable Integer oid) {

        DrugItemRes response = medicineService.findBangItem(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "전체 의약품 목록(천사방)")
    @GetMapping("/list")
    public ResponseEntity<ApiResponse<List<DrugItemRes>>> medicineList(
        @ParameterObject @Valid DrugItemReq request,
        @ParameterObject @Valid PaginationReq paginationRequest) {

        paginationRequest.setOffset();

        List<DrugItemRes> response = bang1004Service.findDrugList(request, paginationRequest);

        return DefaultRes.build(response);
    }

    @Operation(summary = "약품 단일 상세 정보")
    @GetMapping("/{oid}")
    public ResponseEntity<ApiResponse<MedicineRes>> getMedicine(@PathVariable Integer oid) {

        MedicineRes response = medicineService.findByOid(oid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "의약품 재고 현황")
    @GetMapping("/stock")
    public ResponseEntity<ApiResponse<List<MedicineStockRes>>> medicineStockList(
        @ParameterObject @Valid MedicineStockReq request) {

        List<MedicineStockRes> response = medicineStockService.findMedicineStcokList(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "의약품 구매/재고보정 목록")
    @GetMapping("/stock/correction-list")
    public ResponseEntity<ApiResponse<List<MedStock>>> medicineStockCorrectionList(
        @Parameter(description = "구매: P, 재고보정: C") @RequestParam StockType type,
        @RequestParam Integer schoolOid, @RequestParam(required = false) Integer medicineOid) {

        List<MedStock> response = medicineStockService.findCorrectionList(type, schoolOid,
            medicineOid);

        return DefaultRes.build(response);
    }

    @Operation(summary = "재고 현황 엑셀 다운로드")
    @GetMapping("/stock/excel")
    public void excelDownload(@ParameterObject @Valid MedicineStockReq request,
        HttpServletResponse response) throws IOException {

        byte[] file = medicineStockService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_약품현황_및_재고.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "의약품 사용 내역")
    @GetMapping("/{oid}/history")
    public ResponseEntity<ApiResponse<List<MedicineUsingHistoryRes>>> medicineHistory(
        @PathVariable Integer oid, @ParameterObject @Valid MedicineUsingHistoryReq request) {

        request.setMedicineOid(oid);

        List<MedicineUsingHistoryRes> response = medicineStockService.findMedicineUsingHistoryList(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "의약품 재고 정보 수정")
    @PostMapping("/stock")
    public ResponseEntity<ApiResponse<MedStock>> medicineStockModify(
        @RequestBody @Valid MedicineStockSaveReq request,
        @AuthenticationPrincipal AuthenticationObject ao) {

        MedStock response = medicineStockService.updateStock(request, ao);

        return DefaultRes.build(response);
    }

    @Operation(summary = "의약품 사용 등록")
    @PostMapping
    public ResponseEntity<ApiResponse<MedicineRes>> registerMedicine(
        @RequestBody @Valid MedicineSaveReq request) {

        // 약품 등록 및 응답 생성 (이미 조회한 데이터 재사용, DB 재조회 없음)
        // 내부에서 비동기로 캐시 프리로드도 처리됨
        MedicineRes response = medicineService.addSchoolMedicineAndBuildResponse(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "의약품 수정")
    @PatchMapping("/{oid}")
    public ResponseEntity<ApiResponse<MedicineRes>> medicineModify(
        @PathVariable Integer oid,
        @RequestBody @Valid MedicineModifyReq request) {

        request.setOid(oid);

        MedicineRes response = medicineService.modifyMedicine(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "구매/재고보정 목록 삭제")
    @DeleteMapping("/stock")
    public ResponseEntity<ApiResponse<Void>> medicineStockDelete(@RequestParam List<Integer> oid,
        @AuthenticationPrincipal AuthenticationObject ao) {

        medicineStockService.removeStockList(oid, ao);

        return DefaultRes.buildDeleteMsg();
    }

    @Operation(summary = "등록된 의약품 삭제")
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> medicineRemove(
        @RequestParam List<Integer> medicineOid) {

        medicineService.removeMedicine(medicineOid);

        return DefaultRes.buildDeleteMsg();
    }
}
