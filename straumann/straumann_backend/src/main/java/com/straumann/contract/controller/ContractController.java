package com.straumann.contract.controller;

import com.straumann.common.DefaultRes;
import com.straumann.common.PaginationRes;
import com.straumann.contract.dto.req.GetContractListReq;
import com.straumann.contract.dto.req.GetTotalContractReq;
import com.straumann.contract.dto.req.UpdateContractReq;
import com.straumann.contract.dto.req.UploadContractReq;
import com.straumann.contract.dto.res.GetContractListRes;
import com.straumann.contract.dto.res.GetContractRes;
import com.straumann.contract.dto.res.GetTotalContractRes;
import com.straumann.contract.service.ContractService;
import com.straumann.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/contract")
@RequiredArgsConstructor
@Tag(name = "계약 API")
@Slf4j
public class ContractController {
    private final ContractService contractService;

    @Operation(summary = "계약 등록", description = "계약을 등록한다.")
    @PreAuthorize("hasRole('1') or hasRole('2') or hasRole('4') or hasRole('5')")
    @PostMapping(consumes = "multipart/form-data")
    public ResponseEntity<DefaultRes.ApiResponse<UploadContractReq>> uploadContract(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam(value = "image", required = false) MultipartFile image,
            @RequestParam("code") String code,
            @RequestParam("date") LocalDate contractDate,
            @RequestParam("package") Long kindOfPackage,
            @RequestParam("amount") Long contractAmount
    ) {
        UploadContractReq req = UploadContractReq.builder()
                .contractDate(contractDate)
                .code(code)
                .kindOfPackage(kindOfPackage)
                .contractAmount(contractAmount)
                .build();
        return DefaultRes.build(contractService.uploadContract(user, req, image));
    }

    @Operation(summary = "계약 수정", description = "계약을 수정한다.")
    @PreAuthorize("hasRole('1') or hasRole('2') or hasRole('4') or hasRole('5')")
    @PatchMapping(consumes = "multipart/form-data")
    public ResponseEntity<DefaultRes.ApiResponse<UpdateContractReq>> updateContract(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam(value = "image", required = false) MultipartFile image,
            @RequestParam("id") Long id,
            @RequestParam("code") String code,
            @RequestParam("date") LocalDate contractDate,
            @RequestParam("package") Long kindOfPackage,
            @RequestParam("amount") Long contractAmount
    ) {
        UpdateContractReq req = UpdateContractReq.builder()
                .contractId(id)
                .code(code)
                .contractDate(contractDate)
                .kindOfPackage(kindOfPackage)
                .contractAmount(contractAmount)
                .build();
        return DefaultRes.build(contractService.updateContract(user, req, image));
    }

    @Operation(summary = "계약 삭제", description = "계약을 삭제한다.")
    @PreAuthorize("hasRole('1') or hasRole('2') or hasRole('4') or hasRole('5')")
    @DeleteMapping
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteContract(
            @AuthenticationPrincipal LoginRes user,
            @RequestParam("id") Long id
    ) {
        return DefaultRes.build(contractService.deleteContract(user, id));
    }

    @Operation(summary = "계약 상세 조회", description = "계약서를 자세히 본다.")
    @GetMapping("/detail/{id}")
    public ResponseEntity<DefaultRes.ApiResponse<GetContractRes>> getContract(
            @AuthenticationPrincipal LoginRes user,
            @PathVariable Long id
    ) {
        return DefaultRes.build(contractService.getContract(user, id));
    }

    @Operation(summary = "계약 목록 조회", description = "계약 목록을 조회한다.")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<PaginationRes<GetContractListRes>>> getContractList(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetContractListReq req
    ) {
        return DefaultRes.build(contractService.getContractList(user, req));
    }

    @Operation(summary = "계약 목록 조회 - 총 금액 계산", description = "계약 목록 조회에서 총 합계 금액 계산")
    @GetMapping("/total")
    public ResponseEntity<DefaultRes.ApiResponse<GetTotalContractRes>> getTotalContract(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetTotalContractReq req
    ) {
        return DefaultRes.build(contractService.getTotalContract(user, req));
    }

}
