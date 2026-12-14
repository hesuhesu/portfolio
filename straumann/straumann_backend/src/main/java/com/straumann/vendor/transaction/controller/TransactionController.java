package com.straumann.vendor.transaction.controller;

import com.straumann.common.DefaultRes;
import com.straumann.common.PaginationRes;
import com.straumann.user.auth.dto.res.LoginRes;
import com.straumann.vendor.transaction.dto.req.DeleteTransactionHistoryPerIdentifyKey;
import com.straumann.vendor.transaction.dto.req.DeleteTransactionHistoryReq;
import com.straumann.vendor.transaction.dto.req.GetTransactionHistoryReq;
import com.straumann.vendor.transaction.dto.res.GetTransactionHistoryRes;
import com.straumann.vendor.transaction.service.TransactionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;

@RestController
@RequestMapping("/api/vendor/transaction")
@RequiredArgsConstructor
@Tag(name = "거래 관련")
@Slf4j
public class TransactionController {
    private final TransactionService transactionService;

    @Operation(summary = "거래 관련 엑셀 파일 업로드", description = "거래 관련 엑셀 파일을 업로드 한다. (개별 파일 업로드 가능)")
    @PreAuthorize("hasRole('1')")
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<DefaultRes.ApiResponse<Void>> uploadTransactionFile(
            @AuthenticationPrincipal LoginRes user,
            @RequestPart(value = "balance", required = false) MultipartFile balanceFile,
            @RequestPart(value = "sale", required = false) MultipartFile saleFile,
            @RequestPart(value = "payment", required = false) MultipartFile paymentFile
    ) {
        try {
            // 최소 1개 파일은 업로드되어야 함
            if (balanceFile == null && saleFile == null && paymentFile == null) {
                throw new IllegalArgumentException("최소 1개의 파일은 업로드해야 합니다.");
            }
            
            return DefaultRes.build(transactionService.uploadTransactionFile(user, balanceFile, saleFile, paymentFile));
        } catch (Exception e) {
            log.error("거래 관련 엑셀 파일 업로드 에러 발생 - user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @Operation(summary = "거래 내역 조회", description = "거래 내역을 조회한다.")
    @GetMapping
    public ResponseEntity<DefaultRes.ApiResponse<PaginationRes<GetTransactionHistoryRes>>> getTransactionHistory(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetTransactionHistoryReq req
    ) {
        return DefaultRes.build(transactionService.getTransactionHistory(user, req));
    }

    @Operation(summary = "거래 내역 삭제", description = "거래 내역을 삭제한다.")
    @DeleteMapping
    @PreAuthorize("hasRole('1')")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteTransactionHistory(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody DeleteTransactionHistoryReq req
    ) {
        log.info("deleteTransactionHistory 요청 - user : {}, req : {}", user.getUid(), req);
        return DefaultRes.build(transactionService.deleteTransactionHistory(user, req));
    }

    @Operation(summary = "거래 내역 키 값 삭제", description = "거래 내역을 identifyKey기준으로 삭제한다.")
    @DeleteMapping("/identify-key")
    @PreAuthorize("hasRole('1')")
    public ResponseEntity<DefaultRes.ApiResponse<Void>> deleteTransactionHistoryPerIdentifyKey(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody DeleteTransactionHistoryPerIdentifyKey req
    ) {
        log.info("deleteTransactionHistoryPerIdentifyKey 요청 - user : {}, req : {}", user.getUid(), req);
        return DefaultRes.build(transactionService.deleteTransactionHistoryPerIdentifyKey(user, req));
    }

    @Operation(summary = "거래 내역 엑셀 다운로드", description = "거래 내역을 엑셀로 다운로드 한다.")
    @GetMapping("/excel")
    public ResponseEntity<byte[]> downloadExcelTransactionHistory(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetTransactionHistoryReq req
    ) {
        try {
            String filename = "거래_내역_엑셀_다운로드.xlsx";

            byte[] excel = transactionService.exportTransactionHistoryDto(
                    transactionService.getTransactionHistoryList(user, req),
                    LocalDate.now(),
                    req.getCode()
            );
            HttpHeaders httpHeaders = new HttpHeaders();
            httpHeaders.setContentDisposition(
                    ContentDisposition.builder("attachment")
                            .filename(filename, java.nio.charset.StandardCharsets.UTF_8)
                            .build()
            );
            // ✅ XLSX MIME 타입으로 변경
            httpHeaders.setContentType(MediaType.parseMediaType(
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            ));

            return new ResponseEntity<>(excel, httpHeaders, HttpStatus.OK);
        } catch (Exception e) {
            log.error("거래 내역 엑셀 다운로드 에러 발생 : user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new RuntimeException(e);
        }
    }

    @Operation(summary = "거래 내역 pdf 다운로드", description = "거래 내역을 pdf로 다운로드 한다.")
    @GetMapping("/pdf")
    public ResponseEntity<byte[]> downloadPdfTransactionHistory(
            @AuthenticationPrincipal LoginRes user,
            @ModelAttribute GetTransactionHistoryReq req
    ) {
        try {
            String filename = "거래내역.pdf";

            byte[] pdf = transactionService.exportTransactionHistoryDataPdf(
                    transactionService.getTransactionHistoryList(user, req),
                    LocalDate.now(),
                    req.getCode()
            );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentDisposition(
                    ContentDisposition.attachment()
                            .filename(filename, StandardCharsets.UTF_8)
                            .build()
            );
            headers.setContentType(MediaType.APPLICATION_PDF);
            headers.setContentLength(pdf.length);

            return new ResponseEntity<>(pdf, headers, HttpStatus.OK);

        } catch (Exception e) {
            log.error("거래 내역 pdf 다운로드 에러 발생 : user : {}, errorMessage : {}", user.getUid(), e.getMessage());
            throw new RuntimeException(e);
        }
    }

}
