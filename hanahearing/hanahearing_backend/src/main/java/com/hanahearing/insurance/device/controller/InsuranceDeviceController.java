package com.hanahearing.insurance.device.controller;

import com.hanahearing.common.DefaultRes;
import com.hanahearing.domain.InsuranceDeviceFile;
import com.hanahearing.exception.CommonException;
import com.hanahearing.exception.enums.ExceptionCode;
import com.hanahearing.domain.User;
import com.hanahearing.domain.enums.InsuranceDeviceFileType;
import com.hanahearing.insurance.device.controller.req.AuthorizationReq;
import com.hanahearing.insurance.device.controller.req.InsuranceDeviceSearchReq;
import com.hanahearing.insurance.device.controller.req.SuitableManagementClaimReq;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceDetailRes;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceDocumentRes;
import com.hanahearing.insurance.device.controller.res.InsuranceDeviceSearchRes;
import com.hanahearing.insurance.device.service.InsuranceDeviceService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import net.sf.jasperreports.engine.JRException;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/insurance/device")
@Tag(name = "보조기기 급여지급 청구 관리", description = "보조기기 급여지급 청구 관리 API")
public class InsuranceDeviceController {

    private final InsuranceDeviceService insuranceDeviceService;

    @GetMapping("/search")
    @Operation(summary = "보조기기 급여지급 청구 목록 검색")
    @PreAuthorize("@authValidator.validateFranchiseId(#user, #req.franchiseId)")
    public ResponseEntity<InsuranceDeviceSearchRes> searchInsuranceDevices(
            @ParameterObject InsuranceDeviceSearchReq req,
            @AuthenticationPrincipal User user) {
        InsuranceDeviceSearchRes response = insuranceDeviceService.searchInsuranceDevices(req);
        return DefaultRes.build(response);
    }

    @GetMapping("/{insuranceDocumentId}")
    @Operation(summary = "보조기기 급여지급 청구 상세조회")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
    public ResponseEntity<InsuranceDeviceDetailRes> getInsuranceDeviceSaleDetail(
            @PathVariable Long insuranceDocumentId,
            @AuthenticationPrincipal User user) {
        return DefaultRes.build(insuranceDeviceService.getInsuranceDeviceSaleDetail(insuranceDocumentId, user));
    }

    @PostMapping("/{insuranceDocumentId}/files")
    @Operation(summary = "보험 파일 업로드",
            description = "보조기기 급여지급 청구에 필요한 파일을 업로드합니다. " +
                    "업로드 성공 시 파일 정보를 반환하며, fileKey를 사용하여 /hanahearingFile/insurance_device/{fileKey} 경로로 다운로드할 수 있습니다.")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
    public ResponseEntity<List<InsuranceDeviceFile>> uploadFile(
            @PathVariable Long insuranceDocumentId,
            @Parameter(description = "파일 타입 (HEARING_TEST, FITTING_REPORT, PAYMENT_RECEIPT, TAX_INVOICE, SUITABLE_MANAGEMENT_CLAIM, …, OTHER_DOCUMENTS 등)",
                    example = "HEARING_TEST")
            @RequestParam InsuranceDeviceFileType fileType,
            @Parameter(description = "업로드할 파일 목록")
            @RequestParam(value = "files", required = false) List<MultipartFile> files,
            @Parameter(description = "업로드할 단일 파일")
            @RequestParam(value = "file", required = false) MultipartFile file,
            @AuthenticationPrincipal User user) {

        List<MultipartFile> uploadTargets = files;
        if ((uploadTargets == null || uploadTargets.isEmpty()) && file != null) {
            uploadTargets = List.of(file);
        }
        List<InsuranceDeviceFile> uploadedFiles = insuranceDeviceService.uploadFiles(
            insuranceDocumentId, fileType, uploadTargets, user);
        return DefaultRes.build(uploadedFiles, "파일 업로드가 완료되었습니다.");
    }

    @PutMapping("/{insuranceDocumentId}/files")
    @Operation(summary = "보험 파일 교체",
        description = "기존 파일을 새 파일로 교체합니다. 기존 파일이 없는 경우에도 새 파일이 업로드됩니다. " +
                "교체 성공 시 파일 정보를 반환하며, fileKey를 사용하여 /hanahearingFile/insurance_device/{fileKey} 경로로 다운로드할 수 있습니다.")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
    public ResponseEntity<InsuranceDeviceFile> replaceFile(
            @PathVariable Long insuranceDocumentId,
            @Parameter(description = "파일 타입 (HEARING_TEST, FITTING_REPORT, …)",
                    example = "HEARING_TEST")
            @RequestParam InsuranceDeviceFileType fileType,
            @Parameter(description = "교체할 파일 목록(첫 파일만 사용)")
            @RequestParam(value = "files", required = false) List<MultipartFile> files,
            @Parameter(description = "교체할 단일 파일")
            @RequestParam(value = "file", required = false) MultipartFile file,
            @AuthenticationPrincipal User user) {

        List<MultipartFile> replaceTargets = files;
        if ((replaceTargets == null || replaceTargets.isEmpty()) && file != null) {
            replaceTargets = List.of(file);
        }
        if (replaceTargets == null || replaceTargets.isEmpty()) {
            throw new CommonException(ExceptionCode.INVALID_FORM);
        }
        InsuranceDeviceFile replacedFile = insuranceDeviceService.replaceFile(
            insuranceDocumentId, fileType, replaceTargets.get(0), user);
        return DefaultRes.build(replacedFile, "파일 교체가 완료되었습니다.");
    }

    @DeleteMapping("/{insuranceDocumentId}/files")
    @Operation(summary = "보험 파일 삭제",
            description = "보조기기 급여지급 청구에서 특정 타입의 파일을 삭제합니다. 기타서류 등 다건은 fileKey로 특정 건만 삭제할 수 있습니다.")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
    public ResponseEntity<DefaultRes> deleteFile(
            @PathVariable Long insuranceDocumentId,
            @Parameter(description = "삭제할 파일 타입",
                    example = "HEARING_TEST")
            @RequestParam InsuranceDeviceFileType fileType,
            @Parameter(description = "다건 파일 타입에서 삭제할 특정 fileKey")
            @RequestParam(required = false) String fileKey,
            @AuthenticationPrincipal User user) {

        insuranceDeviceService.deleteFile(insuranceDocumentId, fileType, fileKey, user);
        return DefaultRes.build(null, "파일 삭제가 완료되었습니다.");
    }

    @PostMapping("/{insuranceDocumentId}/pdf")
    @Operation(summary = "적합관리청구서 파일 생성", description = "보조기기 급여지급 청구에서 파일(PDF)이 없는 경우(fileKey = null) 새롭게 PDF를 생성합니다.")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
    public ResponseEntity<InsuranceDeviceDocumentRes> addDocumentFile(
        @PathVariable Long insuranceDocumentId,
        @Parameter(description = "생성할 파일 타입 (SUITABLE_MANAGEMENT_CLAIM)",
            example = "SUITABLE_MANAGEMENT_CLAIM")
        @RequestParam InsuranceDeviceFileType fileType,
        @AuthenticationPrincipal User user) throws JRException {

        InsuranceDeviceDocumentRes response = insuranceDeviceService.generateDocumentFile(
            insuranceDocumentId, fileType, user);

        return DefaultRes.build(response, "문서 파일이 생성되었습니다.");
    }

    @PatchMapping(value = "/{insuranceDocumentId}/suitable-management-claim")
    @Operation(summary = "적합관리청구서 정보 업데이트",
        description = "보조기기 급여지급청구서의 적합관리청구서 정보를 업데이트합니다. " +
            "기존 데이터가 있는 경우에만 업데이트를 수행합니다.")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
    public ResponseEntity<InsuranceDeviceDocumentRes> updateSuitableManagementClaim(
        @PathVariable Long insuranceDocumentId,
        @RequestBody SuitableManagementClaimReq suitableManagementClaimReq,
        @AuthenticationPrincipal User user) throws JRException {

        InsuranceDeviceDocumentRes result = insuranceDeviceService.updateSuitableManagementClaim(
            insuranceDocumentId, suitableManagementClaimReq, user);

        return DefaultRes.build(result);
    }

    @PatchMapping(value = "/{insuranceDocumentId}/authorization")
    @Operation(summary = "위임장 정보 업데이트",
        description = "보조기기 급여지급 청구 위임장의 상세 정보를 업데이트합니다. " +
            "기존 데이터가 있는 경우에만 업데이트를 수행합니다.")
    @PreAuthorize("@authValidator.validateAuthInsuranceDocumentId(#user, #insuranceDocumentId)")
    public ResponseEntity<InsuranceDeviceDocumentRes> updateAuthorization(
        @PathVariable Long insuranceDocumentId,
        @RequestBody AuthorizationReq authorizationReq,
        @AuthenticationPrincipal User user) throws JRException {

        InsuranceDeviceDocumentRes result = insuranceDeviceService.updateAuthorization(
            insuranceDocumentId, authorizationReq, user);

        return DefaultRes.build(result);
    }

    @PostMapping(value = "/{insuranceDocumentId}/sign", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @Operation(summary = "보조기기 급여 지급 청구 서명 등록",
        description = "보조기기 급여 지급 청구 작성에서 서명(파일)을 등록합니다.")
    public ResponseEntity<DefaultRes> addSign(
        @PathVariable Long insuranceDocumentId,
        @Parameter(description = "서명 파일 타입을 지정합니다.   ")
        @RequestParam InsuranceDeviceFileType fileType,
        @RequestPart MultipartFile sign,
        @AuthenticationPrincipal User user) throws JRException {

        insuranceDeviceService.saveSign(insuranceDocumentId, fileType, sign, user);
        return DefaultRes.build(null, "서명이 등록 되었습니다..");
    }
}
