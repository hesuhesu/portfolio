package com.straumann.tax.controller;

import com.straumann.common.DefaultRes;
import com.straumann.common.PaginationRes;
import com.straumann.tax.dto.req.DeleteTaxPerIdentifyKeyReq;
import com.straumann.tax.dto.req.DeleteTaxReq;
import com.straumann.tax.dto.req.GetTaxListReq;
import com.straumann.tax.dto.res.GetTaxListRes;
import com.straumann.tax.service.TaxService;
import com.straumann.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/tax")
@RequiredArgsConstructor
@Slf4j
@Tag(name = "세금계산서 API")
public class TaxController {
    private final TaxService taxService;

    @Operation(summary = "세금계산서 파일 업로드", description = "세금 계산서 파일을 업로드 한다.")
    @PreAuthorize("hasRole('1')")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> uploadTransactionFile(
            @AuthenticationPrincipal LoginRes user,
            @RequestPart("tax") MultipartFile taxFile
    ) {
        try {
            return DefaultRes.build(taxService.uploadTaxFile(user, taxFile));
        } catch (Exception e) {
            log.error("세금계산서 파일 업로드 에러 발생 - user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @Operation(summary = "세금계산서 목록 조회", description = "세금계산서 목록을 조회한다.")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<PaginationRes<GetTaxListRes>>> getTaxList(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetTaxListReq req
    ) {
        return DefaultRes.build(taxService.getTaxList(user, req));
    }

    @Operation(summary = "세금계산서 삭제", description = "세금계산서를 삭제한다.")
    @DeleteMapping
    @PreAuthorize("hasRole('1')")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteTax(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody DeleteTaxReq req
    ) {
        log.info("deleteTax 호출 - user : {}, req : {}", user.getUid(), req);
        return DefaultRes.build(taxService.deleteTax(user, req));
    }

    @Operation(summary = "세금계산서 식별자별 삭제", description = "식별자별로 세금계산서를 삭제한다.")
    @DeleteMapping("/identify-key")
    @PreAuthorize("hasRole('1')")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteTaxPerIdentifyKey(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody DeleteTaxPerIdentifyKeyReq req
    ) {
        log.info("deleteTaxPerIdentifyKey 호출 - user : {}, req : {}", user.getUid(), req);
        return DefaultRes.build(taxService.deleteTaxPerIdentifyKey(user, req));
    }

}
