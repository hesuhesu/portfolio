package com.healingsam.angeljournal.user.mytreatment.controller;

import com.healingsam.angeljournal.common.Constant;
import com.healingsam.angeljournal.common.DefaultRes;
import com.healingsam.angeljournal.common.DefaultRes.ApiResponse;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentListReq;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSave2Req;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSaveReq;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentSymptomSaveReq;
import com.healingsam.angeljournal.user.mytreatment.dto.req.MyTreatmentTrSaveReq;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentListRes;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentSymptomSaveRes;
import com.healingsam.angeljournal.user.mytreatment.dto.res.MyTreatmentTrSaveRes;
import com.healingsam.angeljournal.user.mytreatment.service.MyTreatmentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.IOException;
import java.net.URLEncoder;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/my-treatment")
public class MyTreatmentController {

    private final MyTreatmentService myTreatmentService;

    @Operation(summary = "나의 처방(맞춤 처방) 목록 조회", description = "나의 처방(맞춤 처방) 목록을 조회합니다.")
    @GetMapping
    public ResponseEntity<ApiResponse<List<MyTreatmentListRes>>> myTreatmentList(
        @ParameterObject @Valid MyTreatmentListReq request) {

        if (request.getSymptomCategoryCodeList() == null || request.getSymptomCategoryCodeList()
            .isEmpty()) {
            request.setSymptomCategoryCodeList(Constant.SC_USED.keySet().stream().toList());
        }

        List<MyTreatmentListRes> response = myTreatmentService.findMyTreatmentList(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "나의 처방(맞춤 처방) 목록 엑셀 다운")
    @GetMapping("/excel")
    public void myTreatmentListExcel(
        @ParameterObject @Valid MyTreatmentListReq request, HttpServletResponse response)
        throws IOException {

        byte[] file = myTreatmentService.downloadExcel(request);

        String now = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMddHHmm"));

        String fileName = URLEncoder.encode(now + "_맞춤처방_목록.xlsx", "UTF-8")
            .replaceAll("\\+", "%20");

        response.setContentType(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''" + fileName);
        response.getOutputStream().write(file);
        response.getOutputStream().flush();
    }

    @Operation(summary = "나의 처방(맞춤 처방) 저장 -  맞춤 처방 페이지", description = "나의 처방(맞춤 처방)을 등록합니다.")
    @PostMapping("/page")
    public ResponseEntity<ApiResponse<List<MyTreatmentListRes>>> myTreatmentSave2(
        @RequestBody @Valid MyTreatmentSave2Req request) {

        List<MyTreatmentListRes> response = myTreatmentService.saveMyTreatment2(request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "나의 처방(맞춤 처방) 저장 -  메인페이지", description = "나의 처방(맞춤 처방)을 등록합니다.")
    @PostMapping
    public ResponseEntity<ApiResponse<Void>> myTreatmentSave(
        @RequestBody @Valid MyTreatmentSaveReq request) {

        myTreatmentService.saveMyTreatment(request);

        return DefaultRes.buildCreateMsg();
    }

    @Operation(summary = "나의 처방(맞춤 처방) 내 증상 추가")
    @PostMapping("/symptom")
    public ResponseEntity<ApiResponse<MyTreatmentSymptomSaveRes>> myTreatmentElementAdd(
        @RequestBody @Valid MyTreatmentSymptomSaveReq request) {

        MyTreatmentSymptomSaveRes response = myTreatmentService.addMyTreatmentSymptom(
            request);

        return DefaultRes.build(response);
    }

    @Operation(summary = "나의 처방(맞춤 처방) 내 처방 추가")
    @PostMapping("/treatment")
    public ResponseEntity<ApiResponse<MyTreatmentTrSaveRes>> myTreatmentElementAdd(
        @RequestBody @Valid MyTreatmentTrSaveReq request) {

        MyTreatmentTrSaveRes response = myTreatmentService.addMyTreatmentTr(
            request);

        return DefaultRes.build(response);
    }

//    @Operation(summary = "맞춤처방 증상 삭제 - 맞춤 처방 페이지")
//    @PostMapping("/symptom")
//    public ResponseEntity<ApiResponse<Void>> myTreatmentSymptomRemove(
//        @RequestParam Integer schoolOid, @RequestParam Integer treatNo, @RequestParam Integer oid) {
//
//        myTreatmentService.removeMyTreatmentSymptom(schoolOid, treatNo, oid);
//
//        return DefaultRes.buildDeleteMsg();
//    }

    @Operation(summary = "나의 처방(맞춤 처방) 내 증상/처치 삭제", description = "나의 처방(맞춤 처방) 내 특정 증상/처치를 삭제합니다.")
    @DeleteMapping("/{oid}")
    public ResponseEntity<ApiResponse<Void>> myTreatmentRemoveElement(
        @RequestParam Integer schoolOid,
        @RequestParam Integer treatmentNumber,
        @Parameter(description = "증상 계통 코드(증상을 삭제할 경우만)") @RequestParam(required = false) String symptomCategoryCode,
        @PathVariable Integer oid) {

        myTreatmentService.removeMyTreatmentElement(oid, treatmentNumber, symptomCategoryCode,
            schoolOid);

        return DefaultRes.buildDeleteMsg();
    }

    @Operation(summary = "나의 처방(맞춤 처방) 목록 삭제", description = "나의 처방(맞춤 처방) 목록을 삭제합니다.")
    @DeleteMapping
    public ResponseEntity<ApiResponse<Void>> myTreatmentRemove(
        @RequestParam Integer schoolOid, @RequestParam List<String> treatmentNumber) {

        myTreatmentService.removeMyTreatmentList(schoolOid, treatmentNumber);

        return DefaultRes.buildDeleteMsg();
    }
}
