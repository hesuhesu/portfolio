package com.material.inquiry.controller;

import com.material.common.DefaultRes;
import com.material.inquiry.dto.req.CompleteInquiryReq;
import com.material.inquiry.dto.req.CreateInquiryReq;
import com.material.inquiry.dto.req.DeleteInquiryReq;
import com.material.inquiry.dto.req.GetInquiryListReq;
import com.material.inquiry.dto.res.DeleteInquiryRes;
import com.material.inquiry.dto.res.GetInquiryDetailRes;
import com.material.inquiry.service.InquiryService;
import com.material.user.auth.dto.res.LoginRes;
import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inquiry")
@RequiredArgsConstructor
@Slf4j
public class InquiryController {
    private final InquiryService inquiryService;

    @PostMapping
    @Operation(description = "문의 내역 작성하기")
    public ResponseEntity<DefaultRes.ApiResponse<GetInquiryDetailRes>> createInquiry(
            @RequestBody CreateInquiryReq createInquiryReq
    ) {
        return DefaultRes.build(inquiryService.createInquiry(createInquiryReq));
    }

    @GetMapping("/list")
    @Operation(description = "문의 목록 조회")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<List<GetInquiryDetailRes>>> getInquiryList(
            @AuthenticationPrincipal LoginRes user,
            @ParameterObject GetInquiryListReq getInquiryListReq
    ) {
        return DefaultRes.build(inquiryService.getInquiryList(getInquiryListReq));
    }

    @PostMapping("/complete")
    @Operation(description = "문의 확인 완료 처리")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<GetInquiryDetailRes>> completeInquiry(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody CompleteInquiryReq completeInquiryReq
    ) {
        return DefaultRes.build(inquiryService.completeInquiry(completeInquiryReq));
    }

    @DeleteMapping("/delete")
    @Operation(description = "문의 삭제 처리")
    @PreAuthorize("@authz.lv1User(#user)")
    public ResponseEntity<DefaultRes.ApiResponse<DeleteInquiryRes>> deleteInquiry(
            @AuthenticationPrincipal LoginRes user,
            @RequestBody DeleteInquiryReq deleteInquiryReq
    ) {
        return DefaultRes.build(inquiryService.deleteInquiry(deleteInquiryReq));
    }
}
